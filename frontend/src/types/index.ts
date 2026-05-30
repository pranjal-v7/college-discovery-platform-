export interface User {
  id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface PlacementStats {
  averagePackage: number; // in INR
  highestPackage: number; // in INR
  placementPercentage: number; // e.g., 96 for 96%
  topRecruiters: string[];
}

export interface College {
  id: string;
  name: string;
  location: string;
  fees: number; // Annual fee in INR
  rating: number; // out of 5.0
  overview: string;
  courses: string[]; // parsed from JSON
  placementStats: PlacementStats; // parsed from JSON
  imageUrl: string | null;
}

export interface SavedCollege {
  id: string;
  userId: string;
  collegeId: string;
  createdAt: string;
  college: College;
}

export interface PaginationInfo {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface CollegeListResponse {
  colleges: College[];
  pagination: PaginationInfo;
}
