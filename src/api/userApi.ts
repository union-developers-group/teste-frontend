import type { ApiResponse } from '../types/user';

const BASE_URL = 'https://randomuser.me/api';
const SEED = 'findpeople';
const RESULTS = 100;

export async function fetchUsers(page: number): Promise<ApiResponse> {
  const response = await fetch(
    `${BASE_URL}?seed=${SEED}&page=${page}&results=${RESULTS}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }

  return response.json();
}

export async function fetchUserById(userId: string): Promise<ApiResponse> {
  const response = await fetch(
    `${BASE_URL}?seed=${SEED}&results=100`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }

  const data: ApiResponse = await response.json();
  const user = data.results.find((u) => u.login.uuid === userId);

  if (!user) {
    throw new Error('User not found');
  }

  return { results: [user], info: data.info };
}
