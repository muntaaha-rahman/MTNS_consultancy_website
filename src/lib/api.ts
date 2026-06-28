const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ── Types ──────────────────────────────────────────────────────────────────────

export interface Country {
  id: string;
  name: string;
  code: string;
  flag_url: string | null;
  region: string | null;
  is_active: boolean;
}

export interface UniversitySummary {
  id: string;
  name: string;
  city: string;
  country: { name: string; code: string };
}

export interface University extends UniversitySummary {
  website: string | null;
  logo_url: string | null;
  ranking_qs: number | null;
  ranking_the: number | null;
  total_students: number | null;
  international_students: number | null;
  description: string | null;
  is_active: boolean;
}

export interface Course {
  id: string;
  title: string;
  level: "undergraduate" | "postgraduate" | "phd" | "foundation" | "diploma";
  subject: string | null;
  duration_months: number | null;
  tuition_fee: number | null;
  currency: string;
  intake_month: string | null;
  ielts_min: number | null;
  description: string | null;
  application_url: string | null;
  is_active: boolean;
  university: UniversitySummary;
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string | null;
  amount: number | null;
  currency: string;
  scholarship_type: "full" | "partial" | "fee_waiver" | "stipend" | null;
  eligibility: string | null;
  deadline: string | null;
  description: string | null;
  application_url: string | null;
  is_active: boolean;
  university: UniversitySummary | null;
}

export interface Professor {
  id: string;
  name: string;
  department: string | null;
  email: string | null;
  research_areas: string[] | null;
  bio: string | null;
  profile_url: string | null;
  is_active: boolean;
  university: UniversitySummary;
}

export interface ResearchOpportunity {
  id: string;
  title: string;
  description: string | null;
  requirements: string | null;
  funding_available: boolean;
  funding_amount: number | null;
  funding_currency: string;
  deadline: string | null;
  is_active: boolean;
  university: UniversitySummary;
  professor_name: string | null;
}

export interface InternshipProgram {
  id: string;
  title: string;
  company_name: string;
  description: string | null;
  duration_months: number | null;
  stipend: number | null;
  currency: string;
  deadline: string | null;
  requirements: string | null;
  application_url: string | null;
  is_active: boolean;
  country: Country;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface UserResponse {
  id: string;
  email: string;
  user_type: "mtns_employee" | "student";
  first_name: string;
  last_name: string;
  is_active: boolean;
  email_verified: boolean;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function buildUrl(
  path: string,
  params?: Record<string, string | number | boolean | undefined>
): string {
  const url = new URL(`${BASE_URL}${path}`);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

// ── API functions ─────────────────────────────────────────────────────────────

export async function getCountries(params?: {
  search?: string;
  page?: number;
  size?: number;
}): Promise<PaginatedResponse<Country>> {
  const res = await fetch(
    buildUrl("/countries", params as Record<string, string | number | boolean | undefined>)
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getUniversities(params?: {
  country_id?: string;
  search?: string;
  page?: number;
  size?: number;
}): Promise<PaginatedResponse<University>> {
  const res = await fetch(
    buildUrl("/universities", params as Record<string, string | number | boolean | undefined>)
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getCourses(params?: {
  level?: string;
  subject?: string;
  search?: string;
  university_id?: string;
  page?: number;
  size?: number;
}): Promise<PaginatedResponse<Course>> {
  const res = await fetch(
    buildUrl("/courses", params as Record<string, string | number | boolean | undefined>)
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getScholarships(params?: {
  search?: string;
  university_id?: string;
  page?: number;
  size?: number;
}): Promise<PaginatedResponse<Scholarship>> {
  const res = await fetch(
    buildUrl("/scholarships", params as Record<string, string | number | boolean | undefined>)
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getProfessors(params?: {
  university_id?: string;
  search?: string;
  page?: number;
  size?: number;
}): Promise<PaginatedResponse<Professor>> {
  const res = await fetch(
    buildUrl("/professors", params as Record<string, string | number | boolean | undefined>)
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getResearch(params?: {
  funding_available?: boolean;
  university_id?: string;
  page?: number;
  size?: number;
}): Promise<PaginatedResponse<ResearchOpportunity>> {
  const res = await fetch(
    buildUrl("/research", params as Record<string, string | number | boolean | undefined>)
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getInternships(params?: {
  country_id?: string;
  search?: string;
  page?: number;
  size?: number;
}): Promise<PaginatedResponse<InternshipProgram>> {
  const res = await fetch(
    buildUrl("/internships", params as Record<string, string | number | boolean | undefined>)
  );
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function login(
  email: string,
  password: string
): Promise<TokenResponse> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function registerStudent(data: {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}): Promise<UserResponse> {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getMe(token: string): Promise<UserResponse> {
  const res = await fetch(`${BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// ── Admin types ───────────────────────────────────────────────────────────────

export interface Student {
  id: string;
  user_id: string;
  phone: string | null;
  date_of_birth: string | null;
  ielts_score: number | null;
  gpa: number | null;
  current_education_level: string | null;
  preferred_study_level: string | null;
  is_active: boolean;
  created_at: string;
  user: { email: string; first_name: string; last_name: string };
  nationality: Country | null;
}

export interface CountryInput { name: string; code: string; flag_url?: string; region?: string; is_active?: boolean; }
export interface UniversityInput { country_id: string; name: string; city: string; website?: string; logo_url?: string; ranking_qs?: number | null; ranking_the?: number | null; total_students?: number | null; international_students?: number | null; description?: string; is_active?: boolean; }
export interface CourseInput { university_id: string; title: string; level: string; subject?: string; duration_months?: number | null; tuition_fee?: number | null; currency?: string; intake_month?: string; ielts_min?: number | null; description?: string; requirements?: string; application_url?: string; is_active?: boolean; }
export interface ScholarshipInput { university_id?: string | null; course_id?: string | null; name: string; provider?: string; amount?: number | null; currency?: string; scholarship_type?: string | null; eligibility?: string; deadline?: string | null; description?: string; application_url?: string; is_active?: boolean; }
export interface ProfessorInput { university_id: string; name: string; department?: string; email?: string; research_areas?: string[]; bio?: string; profile_url?: string; google_scholar_url?: string; is_active?: boolean; }
export interface ResearchInput { university_id: string; professor_id?: string | null; title: string; description?: string; requirements?: string; funding_available?: boolean; funding_amount?: number | null; funding_currency?: string; deadline?: string | null; is_active?: boolean; }
export interface InternshipInput { country_id: string; company_name: string; title: string; description?: string; duration_months?: number | null; stipend?: number | null; currency?: string; deadline?: string | null; requirements?: string; application_url?: string; is_active?: boolean; }

// ── Admin helpers ─────────────────────────────────────────────────────────────

function authHeaders(token: string) {
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
}

async function adminReq<T>(method: string, path: string, token: string, body?: unknown): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: body !== undefined ? authHeaders(token) : { Authorization: `Bearer ${token}` },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  if (!res.ok) throw new Error(await res.text());
  if (method === "DELETE" || res.status === 204) return undefined as T;
  return res.json();
}

// ── Admin CRUD ────────────────────────────────────────────────────────────────

export const adminCreateCountry    = (t: string, d: CountryInput)                    => adminReq<Country>("POST",    "/countries",           t, d);
export const adminUpdateCountry    = (t: string, id: string, d: Partial<CountryInput>)   => adminReq<Country>("PUT",     `/countries/${id}`,     t, d);
export const adminDeleteCountry    = (t: string, id: string)                          => adminReq<void>  ("DELETE",  `/countries/${id}`,     t);

export const adminCreateUniversity = (t: string, d: UniversityInput)                 => adminReq<University>("POST",    "/universities",        t, d);
export const adminUpdateUniversity = (t: string, id: string, d: Partial<UniversityInput>) => adminReq<University>("PUT",  `/universities/${id}`,  t, d);
export const adminDeleteUniversity = (t: string, id: string)                          => adminReq<void>  ("DELETE",  `/universities/${id}`,  t);

export const adminCreateCourse     = (t: string, d: CourseInput)                     => adminReq<Course>("POST",    "/courses",             t, d);
export const adminUpdateCourse     = (t: string, id: string, d: Partial<CourseInput>)    => adminReq<Course>("PUT",     `/courses/${id}`,       t, d);
export const adminDeleteCourse     = (t: string, id: string)                          => adminReq<void>  ("DELETE",  `/courses/${id}`,       t);

export const adminCreateScholarship  = (t: string, d: ScholarshipInput)              => adminReq<Scholarship>("POST",    "/scholarships",      t, d);
export const adminUpdateScholarship  = (t: string, id: string, d: Partial<ScholarshipInput>) => adminReq<Scholarship>("PUT", `/scholarships/${id}`, t, d);
export const adminDeleteScholarship  = (t: string, id: string)                        => adminReq<void>  ("DELETE",  `/scholarships/${id}`, t);

export const adminCreateProfessor  = (t: string, d: ProfessorInput)                  => adminReq<Professor>("POST",    "/professors",          t, d);
export const adminUpdateProfessor  = (t: string, id: string, d: Partial<ProfessorInput>) => adminReq<Professor>("PUT",  `/professors/${id}`,    t, d);
export const adminDeleteProfessor  = (t: string, id: string)                          => adminReq<void>  ("DELETE",  `/professors/${id}`,    t);

export const adminCreateResearch   = (t: string, d: ResearchInput)                   => adminReq<ResearchOpportunity>("POST",    "/research",    t, d);
export const adminUpdateResearch   = (t: string, id: string, d: Partial<ResearchInput>)  => adminReq<ResearchOpportunity>("PUT",  `/research/${id}`, t, d);
export const adminDeleteResearch   = (t: string, id: string)                          => adminReq<void>  ("DELETE",  `/research/${id}`,      t);

export const adminCreateInternship = (t: string, d: InternshipInput)                 => adminReq<InternshipProgram>("POST",    "/internships",   t, d);
export const adminUpdateInternship = (t: string, id: string, d: Partial<InternshipInput>) => adminReq<InternshipProgram>("PUT", `/internships/${id}`, t, d);
export const adminDeleteInternship = (t: string, id: string)                          => adminReq<void>  ("DELETE",  `/internships/${id}`,  t);

export async function getStudents(token: string, params?: { page?: number; size?: number; search?: string }): Promise<PaginatedResponse<Student>> {
  const res = await fetch(buildUrl("/students", params as Record<string, string | number | boolean | undefined>), {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
