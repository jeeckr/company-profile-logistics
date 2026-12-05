/* eslint-disable @typescript-eslint/no-explicit-any */
import type { AxiosAdapter, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import * as db from './data'

// Fake network layer: answers every request from local dummy data.
// No real backend is ever contacted.

const ok = (data: any) => ({ status: 'success', message: 'OK', data, pagination: {}, error: '' })
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms))

type Result = { status: number; body: any }
type Handler = (q: URLSearchParams, path: string, body: any) => Result
const json = (data: any): Result => ({ status: 200, body: ok(data) })

const parseBody = (data: any) => {
  try { return typeof data === 'string' ? JSON.parse(data) : data ?? {} } catch { return {} }
}

const routes: [RegExp, Handler][] = [
  [/^\/frontend\/login$/, (_q, _p, body) => {
    // Demo credentials only. Nothing is stored or verified anywhere.
    if (body.email === 'demo@example.com' && body.password === 'demo1234') {
      return json({ token: 'demo-token', user: { name: 'Demo User', email: body.email } })
    }
    return { status: 401, body: { status: 'error', message: 'Invalid email or password', data: null } }
  }],
  [/^\/country$/, () => json(db.countries)],
  [/^\/frontend\/transhipper\/filter-country$/, (q) =>
    json(db.transhippers.filter((t) => String(t.country_id) === q.get('country_id')))],
  [/^\/frontend\/check-rates$/, (q) => json(db.checkRates(q.get('country_id') || '1'))],
  [/^\/frontend\/other-charge$/, () => json(db.otherCharges)],
  [/^\/frontend\/check-schedule$/, (q) =>
    json(db.checkSchedule(q.get('country_id') || '1', q.get('transhipper_id') || ''))],
  [/^\/frontend\/track-package$/, (q) => {
    const data = db.trackPackage(q.get('tracking_code') || '')
    return data
      ? json(data)
      : { status: 404, body: { status: 'error', message: 'Receipt number not found', data: null } }
  }],
  [/^\/faq-category$/, () => json(db.faqCategories)],
  [/^\/faq$/, () => json(db.faqs)],
  [/^\/term-and-condition$/, () => json(db.termCondition)],
  [/^\/privacy-and-policy$/, () => json(db.privacyPolicy)],
  [/^\/frontend\/social-media\/(\w+)$/, (_q, p) => json(db.social(p.split('/').pop() as string))],
]

export const mockAdapter: AxiosAdapter = async (config: InternalAxiosRequestConfig) => {
  await delay()
  const url = new URL(config.url || '', 'http://mock.local')
  const path = url.pathname.replace(/^\/api/, '')
  const route = routes.find(([re]) => re.test(path))
  const { status, body } = route
    ? route[1](url.searchParams, path, parseBody(config.data))
    : { status: 404, body: { message: 'Not found' } }
  const response = { data: body, status, statusText: String(status), headers: {}, config } as AxiosResponse
  if (status >= 400) return Promise.reject({ response, status, data: body, message: body.message })
  return response
}
