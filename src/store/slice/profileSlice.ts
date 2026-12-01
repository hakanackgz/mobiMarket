import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profileMenu: [
    {
      id: 0,
      title: 'Edit Profile',
      slug: 'edit',
    },
    {
      id: 1,
      title: 'Adress',
      slug: 'adress',
    },
    {
      id: 2,
      title: 'Change Password',
      slug: 'password',
    },
    {
      id: 3,
      title: 'Notifications',
      slug: 'noti',
    },
    {
      id: 4,
      title: 'Securitiy',
      slug: 'securitiy',
    },
    {
      id: 5,
      title: 'Language',
      slug: 'language',
    },
    {
      id: 6,
      title: 'Help & Support',
      slug: 'help',
    },
    {
      id: 7,
      title: 'Legal and Policies',
      slug: 'policies',
    },
    {
      id: 8,
      title: 'Logout',
      slug: 'logout',
    },
  ],
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {},
});

export default profileSlice.reducer;
