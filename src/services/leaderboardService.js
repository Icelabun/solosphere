import axiosInstance from '../utils/axiosInstance';

export const fetchTop = async (limit = 10) => {
  const res = await axiosInstance.get(`/api/leaderboard/top?limit=${limit}`);
  return res.data.users;
};

export default { fetchTop };
