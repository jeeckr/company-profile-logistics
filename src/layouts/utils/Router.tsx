import { lazy } from 'react'
// import * as Landing from '@pages'
import Layout from '..'
import { createBrowserRouter, Navigate } from 'react-router-dom'

const HomePage = lazy(() => import('@pages/HomePage'))
const TrackPackagePage = lazy(() => import('@pages/TrackPackagePage'))
const CheckRatePage = lazy(() => import('@pages/CheckRatePage'))
const CheckSchedulePage = lazy(() => import('@pages/CheckSchedulePage'))
const LoginPage = lazy(() => import('@pages/LoginPage'))
const FaqPage = lazy(() => import('@pages/FaqPage'))
const FaqDetailPage = lazy(() => import('@pages/FaqDetailPage'))
const TermConditionPage = lazy(() => import('@pages/TermConditionPage'))
const PrivacyPolicePage = lazy(() => import('@pages/PrivacyPolicePage'))


export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'track-package', element: <TrackPackagePage /> },
      { path: 'check-rates', element: <CheckRatePage /> },
      { path: 'check-schedule', element: <CheckSchedulePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: 'faq/:id', element: <FaqDetailPage /> },
      { path: 'term-and-condition', element: <TermConditionPage /> },
      { path: 'privacy-and-policy', element: <PrivacyPolicePage /> },
    ],
  },
  // 👇 Route wildcard penangkap URL tidak ditemukan
  { path: '*', element: <Navigate to="/" replace /> },
])