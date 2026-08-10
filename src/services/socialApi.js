import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || '/api/v1',
  credentials: 'include',
  prepareHeaders(headers) {
    headers.set('accept', 'application/json');
    return headers;
  },
});

export const socialApi = createApi({
  reducerPath: 'socialApi',
  baseQuery,
  tagTypes: ['Session', 'Post', 'Profile', 'Comments'],
  endpoints: builder => ({
    getMe: builder.query({
      query: () => '/auth/me',
      transformResponse: response => response.data.user,
      providesTags: ['Session'],
    }),
    login: builder.mutation({
      query: credentials => ({ url: '/auth/login', method: 'POST', body: credentials }),
      transformResponse: response => response.data.user,
      invalidatesTags: ['Session', 'Post', 'Profile'],
    }),
    register: builder.mutation({
      query: account => ({ url: '/auth/register', method: 'POST', body: account }),
      transformResponse: response => response.data.user,
      invalidatesTags: ['Session', 'Post', 'Profile'],
    }),
    logout: builder.mutation({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      async onQueryStarted(_argument, { dispatch, queryFulfilled }) {
        await queryFulfilled;
        dispatch(socialApi.util.updateQueryData('getMe', undefined, () => null));
      },
    }),
    getPosts: builder.query({
      query: ({ scope = 'global', author, before } = {}) => ({
        url: '/posts',
        params: {
          scope,
          ...(author ? { author } : {}),
          ...(before ? { before } : {}),
        },
      }),
      transformResponse: response => response.data,
      providesTags: result => [
        { type: 'Post', id: 'LIST' },
        ...(result?.posts || []).map(post => ({ type: 'Post', id: post.id })),
      ],
    }),
    createPost: builder.mutation({
      query: post => ({ url: '/posts', method: 'POST', body: post }),
      transformResponse: response => response.data.post,
      invalidatesTags: [{ type: 'Post', id: 'LIST' }, 'Profile'],
    }),
    updatePost: builder.mutation({
      query: ({ id, ...patch }) => ({ url: `/posts/${id}`, method: 'PATCH', body: patch }),
      transformResponse: response => response.data.post,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Post', id },
        { type: 'Post', id: 'LIST' },
      ],
    }),
    deletePost: builder.mutation({
      query: id => ({ url: `/posts/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Post', id: 'LIST' }, 'Profile'],
    }),
    getComments: builder.query({
      query: postId => `/posts/${postId}/comments`,
      transformResponse: response => response.data.comments,
      providesTags: (_result, _error, postId) => [{ type: 'Comments', id: postId }],
    }),
    addComment: builder.mutation({
      query: ({ postId, body }) => ({
        url: `/posts/${postId}/comments`,
        method: 'POST',
        body: { body },
      }),
      invalidatesTags: (_result, _error, { postId }) => [
        { type: 'Comments', id: postId },
        { type: 'Post', id: 'LIST' },
      ],
    }),
    deleteComment: builder.mutation({
      query: ({ postId, commentId }) => ({
        url: `/posts/${postId}/comments/${commentId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, { postId }) => [
        { type: 'Comments', id: postId },
        { type: 'Post', id: 'LIST' },
      ],
    }),
    setReaction: builder.mutation({
      query: ({ postId, type = 'like' }) => ({
        url: `/posts/${postId}/reaction`,
        method: 'PUT',
        body: { type },
      }),
      invalidatesTags: (_result, _error, { postId }) => [
        { type: 'Post', id: postId },
        { type: 'Post', id: 'LIST' },
      ],
    }),
    removeReaction: builder.mutation({
      query: postId => ({ url: `/posts/${postId}/reaction`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, postId) => [
        { type: 'Post', id: postId },
        { type: 'Post', id: 'LIST' },
      ],
    }),
    getProfile: builder.query({
      query: username => `/users/${username}`,
      transformResponse: response => response.data.user,
      providesTags: (_result, _error, username) => [{ type: 'Profile', id: username }],
    }),
    updateProfile: builder.mutation({
      query: profile => ({ url: '/users/me', method: 'PATCH', body: profile }),
      transformResponse: response => response.data.user,
      invalidatesTags: ['Session', 'Profile'],
    }),
    followProfile: builder.mutation({
      query: username => ({ url: `/users/${username}/follow`, method: 'PUT' }),
      transformResponse: response => response.data.user,
      invalidatesTags: (_result, _error, username) => [
        { type: 'Profile', id: username },
        { type: 'Post', id: 'LIST' },
      ],
    }),
    unfollowProfile: builder.mutation({
      query: username => ({ url: `/users/${username}/follow`, method: 'DELETE' }),
      transformResponse: response => response.data.user,
      invalidatesTags: (_result, _error, username) => [
        { type: 'Profile', id: username },
        { type: 'Post', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useAddCommentMutation,
  useCreatePostMutation,
  useDeleteCommentMutation,
  useDeletePostMutation,
  useFollowProfileMutation,
  useGetCommentsQuery,
  useGetMeQuery,
  useGetPostsQuery,
  useGetProfileQuery,
  useLazyGetPostsQuery,
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
  useRemoveReactionMutation,
  useSetReactionMutation,
  useUnfollowProfileMutation,
  useUpdatePostMutation,
  useUpdateProfileMutation,
} = socialApi;
