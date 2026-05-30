import prisma from '../prismaClient';

export interface CollegeFilterInput {
  search?: string;
  location?: string;
  maxFees?: number;
  minRating?: number;
  page?: number;
  limit?: number;
}

export const getAllColleges = async (filters: CollegeFilterInput) => {
  const { search, location, maxFees, minRating, page = 1, limit = 10 } = filters;
  const skip = (page - 1) * limit;

  const whereClause: any = {};

  if (search) {
    whereClause.name = {
      contains: search,
      mode: 'insensitive'
    };
  }

  if (location) {
    whereClause.location = {
      contains: location,
      mode: 'insensitive'
    };
  }

  if (maxFees !== undefined && !isNaN(maxFees)) {
    whereClause.fees = {
      lte: Number(maxFees)
    };
  }

  if (minRating !== undefined && !isNaN(minRating)) {
    whereClause.rating = {
      gte: Number(minRating)
    };
  }

  const [colleges, total] = await Promise.all([
    prisma.college.findMany({
      where: whereClause,
      skip,
      take: limit,
      orderBy: { rating: 'desc' }
    }),
    prisma.college.count({
      where: whereClause
    })
  ]);

  return {
    colleges,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    }
  };
};

export const getCollegeById = async (id: string) => {
  return prisma.college.findUnique({
    where: { id }
  });
};

export const saveCollege = async (userId: string, collegeId: string) => {
  // Verify college exists
  const college = await prisma.college.findUnique({
    where: { id: collegeId }
  });

  if (!college) {
    throw new Error('College not found');
  }

  return prisma.savedCollege.upsert({
    where: {
      userId_collegeId: {
        userId,
        collegeId
      }
    },
    update: {},
    create: {
      userId,
      collegeId
    },
    include: {
      college: true
    }
  });
};

export const unsaveCollege = async (userId: string, collegeId: string) => {
  // Check if it exists first to throw descriptive error if needed
  const saved = await prisma.savedCollege.findUnique({
    where: {
      userId_collegeId: {
        userId,
        collegeId
      }
    }
  });

  if (!saved) {
    throw new Error('College is not saved in profile');
  }

  return prisma.savedCollege.delete({
    where: {
      userId_collegeId: {
        userId,
        collegeId
      }
    }
  });
};

export const getSavedColleges = async (userId: string) => {
  const savedList = await prisma.savedCollege.findMany({
    where: { userId },
    include: {
      college: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  return savedList.map((item) => item.college);
};
