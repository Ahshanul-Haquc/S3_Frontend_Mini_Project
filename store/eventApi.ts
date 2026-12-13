import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import type {
  ApiListSuccess,
  ApiSuccess,
  AuthResult,
  Category,
  LoginInput,
  RegisterInput,
  Registration,
  RegistrationInput,
} from '@/lib/types';
import { logout, type AuthState } from '../../S3_Frontend_Mini_Project/store/slices/authSlice';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: '/api', // Next.js rewrites this to the Express backend (see next.config.js)
  prepareHeaders: (headers, { getState }) => {
    // Attach the JWT to every request if we have one
    const { token } = (getState() as { auth: AuthState }).auth;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

// If the backend says 401 while we hold a token, the token is expired/invalid, so log out.
const baseQueryWithAuth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  const result = await rawBaseQuery(args, api, extraOptions);
  const { token } = (api.getState() as { auth: AuthState }).auth;
  if (result.error?.status === 401 && token) {
    api.dispatch(logout());
  }
  return result;
};

const LIST_TAG = { type: 'Registration' as const, id: 'LIST' };

export const eventApi = createApi({
  reducerPath: 'eventApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Registration'],
  endpoints: (builder) => ({
    // ---------- Auth ----------
    login: builder.mutation<AuthResult, LoginInput>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      transformResponse: (response: ApiSuccess<AuthResult>) => response.data,
    }),
    register: builder.mutation<AuthResult, RegisterInput>({
      query: (body) => ({ url: '/auth/register', method: 'POST', body }),
      transformResponse: (response: ApiSuccess<AuthResult>) => response.data,
    }),

    // ---------- Registrations ----------
    // The argument is the category filter (undefined = all). It becomes part of the cache key.
    getRegistrations: builder.query<Registration[], Category | undefined>({
      query: (category) => ({
        url: '/registrations',
        params: category ? { category } : undefined,
      }),
      transformResponse: (response: ApiListSuccess<Registration>) => response.data,
      providesTags: (result) =>
        result
          ? [...result.map(({ id }) => ({ type: 'Registration' as const, id })), LIST_TAG]
          : [LIST_TAG],
    }),

    createRegistration: builder.mutation<Registration, RegistrationInput>({
      query: (body) => ({ url: '/registrations', method: 'POST', body }),
      transformResponse: (response: ApiSuccess<Registration>) => response.data,
      invalidatesTags: [LIST_TAG],
    }),

    updateRegistration: builder.mutation<Registration, { id: number; body: RegistrationInput }>({
      query: ({ id, body }) => ({ url: `/registrations/${id}`, method: 'PUT', body }),
      transformResponse: (response: ApiSuccess<Registration>) => response.data,
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Registration', id }, LIST_TAG],
    }),

    deleteRegistration: builder.mutation<void, number>({
      query: (id) => ({ url: `/registrations/${id}`, method: 'DELETE' }),
      transformResponse: (): void => undefined,
      invalidatesTags: (_result, _error, id) => [{ type: 'Registration', id }, LIST_TAG],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetRegistrationsQuery,
  useCreateRegistrationMutation,
  useUpdateRegistrationMutation,
  useDeleteRegistrationMutation,
} = eventApi;
