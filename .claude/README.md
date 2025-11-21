# StaffSync - Employee Time Tracker

## Project Vision

**StaffSync** is a mobile application designed for small offices and shops to efficiently manage employee attendance and salary advances. It replaces manual paper-based tracking with a simple, digital solution that runs on any smartphone.

### Target Users
- Small shop owners (5-50 employees)
- Small office managers
- Local businesses without complex HR systems

### Core Problems We're Solving
1. Manual time tracking is error-prone and hard to maintain
2. No clear record of who's currently at work
4. Difficult to calculate hours worked per employee
5. Hard to generate reports or review history

---

## Product Approach

### Design Philosophy
- **Simple First**: Easy enough for non-tech-savvy shop owners
- **Quick Operations**: Common tasks (check-in) should take 2-3 taps
- **Mobile-First**: Designed for phones, not desktop
- **Offline-Capable**: Should work with poor internet (future)
- **No Training Required**: Intuitive UI that doesn't need a manual

### Key User Flows

**Daily Use (Shop Owner):**
1. Open app → See who's present today
2. Tap employee → Check them in (or out)
3. Done

**Weekly Use:**
1. Review attendance history
2. Give salary advances when requested
3. Check total hours worked

**Monthly Use:**
1. Review total hours per employee
2. Check outstanding advances
3. (Phase 2) Calculate salary

---

## Technical Architecture

### Technology Choices & Reasoning

**Frontend: React Native + Expo**
- **Why**: Cross-platform (iOS + Android) from single codebase
- **Why Expo**: Faster development, easier deployment, good for MVP
- **TypeScript**: Type safety reduces bugs in production

**Backend: Appwrite (BaaS)**
- **Why**: No need to build/maintain custom backend
- **Why**: Built-in authentication, database, and file storage
- **Why**: Good free tier suitable for small businesses
- **Why**: Real-time capabilities for live dashboard updates
- **Alternative considered**: Firebase (too Google-dependent), Supabase (good but SQL might be overkill)

**State Management: React Query + Context**
- **React Query**: Perfect for server state (caching, syncing, refetching)
- **Context API**: Simple auth state, no need for Redux complexity
- **Why not Redux**: Overkill for this size app

**UI Library: React Native Paper**
- **Why**: Material Design = familiar UI patterns
- **Why**: Pre-built components = faster development
- **Why**: Good accessibility support

**Navigation: React Navigation (Bottom Tabs)**
- **Why**: Standard for React Native
- **Why Bottom Tabs**: Perfect for 4 main sections
- **Easy to understand**: Users familiar with tab navigation

**Package Manager: pnpm**
- **Why**: 2-3x faster than npm
- **Why**: Saves disk space (important for multi-project developers)
- **Why**: Strict dependency resolution catches bugs early
- **Why**: Future-ready for monorepo if we add web dashboard

---

## Feature Breakdown

### Phase 1 - MVP (What We're Building Now)

#### 1. Authentication
**Purpose**: Secure access, each shop has their own data

**Features:**
- Shop registration (shop name, owner details, credentials)
- Login with email/password
- Session management
- Logout

**Business Logic:**
- Each shop is isolated (can't see other shops' data)
- Owner role by default (Phase 2 will add manager/employee roles)

#### 2. Employee Management
**Purpose**: Maintain employee records

**Features:**
- Add employee (name, phone, photo, join date)
- Edit employee details
- View list of all employees
- Search employees by name/phone
- Soft delete (mark inactive, don't actually delete)
- Employee detail view with all their data

**Business Logic:**
- Employee belongs to one shop
- Photo is optional but recommended
- Join date helps track tenure
- Soft delete preserves historical data

#### 3. Time Tracking (Core Feature)
**Purpose**: Track when employees arrive and leave

**Features:**
- Quick check-in (tap employee, mark time)
- Quick check-out (tap employee, mark out time)
- **Multiple check-ins per day** (lunch break, errands, etc.)
- View today's attendance at a glance
- Browse history by date
- Automatic calculation of hours worked
- Show "currently present" status

**Business Logic:**
- One employee can have multiple attendance records per day
- Currently present = has check-in without check-out
- Total daily hours = sum of all (checkout - checkin) for that day
- Times are recorded with actual timestamps, not just clock time
- Can manually adjust time if needed (owner forgot to mark)

**Critical Feature: Multiple Check-ins**
- Employee checks in at 9 AM
- Employee checks out at 12 PM (lunch)
- Employee checks in at 1 PM
- Employee checks out at 5 PM
- Total hours = (12PM - 9AM) + (5PM - 1PM) = 3 + 4 = 7 hours

#### 4. Advance/Loan Tracking
**Purpose**: Record salary advances given to employees

**Features:**
- Record advance amount with date
- Optional note (e.g., "medical emergency")
- View advance history per employee
- See total outstanding per employee
- View all advances across shop

**Business Logic:**
- Advances are loans against future salary
- Not deducted yet (that's Phase 2)
- Total outstanding = sum of all advances where isPaid = false
- Important for salary calculation later

#### 5. Dashboard (Command Center)
**Purpose**: At-a-glance view of shop status

**Features:**
- Today's summary (total employees, present, absent)
- List of currently present employees
- Quick check-out button for present employees
- Quick action buttons (Mark Attendance, Add Advance)
- Real-time updates (refreshes every 30 seconds)

**Business Logic:**
- Present = checked in with no check-out
- Absent = not checked in today OR checked out already
- Dashboard is the home screen (most used feature)

### Phase 2 - Future Enhancements

**Leave Management:**
- Mark employees on leave (sick, vacation, unpaid)
- Track leave history
- Leave balance tracking
- Dashboard shows "On Leave" separately from "Absent"

**Salary Management:**
- Set employee salary (hourly, daily, or monthly)
- Calculate salary based on hours worked
- Automatic deduction of advances from salary
- Mark advances as paid when salary given
- Generate salary slips (PDF)
- Payment history

**Reporting & Analytics:**
- Export attendance reports (PDF, CSV)
- Monthly summary per employee
- Attendance patterns
- Advance usage patterns
- Hours worked trends

**User Roles & Permissions:**
- Owner (full access)
- Manager (can mark attendance, give advances, view reports)
- Employee (view own attendance, advances - self-service portal)

**Notifications:**
- Remind owner to mark attendance
- Alert when employee takes too many advances
- Monthly report reminders

---

## Data Architecture

### Database Collections (Appwrite)

**Users Collection**
- Stores shop owner information
- Links to Appwrite authentication
- Prepared for multi-role system
- Each user = one shop (for now)

**Employees Collection**
- One shop has many employees
- Basic employee information
- Soft delete with isActive flag
- Photo stored separately in Storage

**Attendance Collection**
- One employee has many attendance records
- Each check-in/check-out pair is one record
- Same employee can have multiple records per day
- Date stored as string (YYYY-MM-DD) for easy querying
- Times stored as datetime for accuracy

**Advances Collection**
- One employee has many advances
- Each advance is independent
- isPaid flag for Phase 2 salary deductions
- Date tracking for when advance was given

**Storage Bucket**
- Employee photos
- Max 5MB per photo
- Automatic compression
- Images served via Appwrite CDN

### Data Relationships
- User (Shop) → has many → Employees
- Employee → has many → Attendance records
- Employee → has many → Advances
- All queries filtered by shopId (data isolation)

### Indexes for Performance
- Query employees by shop
- Query attendance by employee
- Query attendance by date
- Query attendance by shop + date
- Find currently present (shop + null checkout)
- Query advances by employee

---

## User Interface Design

### Navigation Structure
**Pattern**: Bottom Tab Navigation (4 tabs)

**Tabs:**
1. **Home** - Dashboard (default screen)
2. **Employees** - Employee list and management
3. **Attendance** - Attendance marking and history
4. **More** - Settings and logout

**Why Bottom Tabs:**
- Familiar pattern (Instagram, Facebook, etc.)
- Easy thumb access on phones
- Always visible (no hamburger menu)
- Clear separation of main functions

### Screen Organization

**Authentication Flow (Stack):**
- Welcome → Login / Register
- No back button after login

**Main App (Tabs):**
- Each tab has its own stack navigation
- Deep linking within tabs
- Modals for quick actions

### Key Design Decisions

**Dashboard as Home:**
- Most frequent use case (check who's present)
- Quick actions prominent
- Real-time data

**Employee-Centric Navigation:**
- Can mark attendance from multiple places:
  - Dashboard quick action
  - Attendance screen
  - Employee detail screen
- Reduces navigation depth

**Minimal Input Forms:**
- Auto-fill current time
- Dropdowns instead of typing
- Smart defaults everywhere

**Status Indicators:**
- Green badge = Present
- Gray badge = Absent
- Color-coded for quick scanning

**Pull-to-Refresh:**
- All list screens support pull-to-refresh
- Feels responsive and native

---

## Development Approach

### Project Structure
Organized by feature and function:
- `components/` - Reusable UI elements
- `screens/` - Full screen pages
- `services/` - API layer (talks to Appwrite)
- `hooks/` - Custom React hooks (wraps services with React Query)
- `context/` - App-wide state (auth)
- `types/` - TypeScript definitions
- `utils/` - Helper functions
- `navigation/` - Navigation setup

### Code Architecture Pattern

**Service Layer:**
- All Appwrite API calls isolated here
- Returns clean data (no Appwrite-specific stuff leaks)
- Handles errors at this level

**Hook Layer:**
- Wraps services with React Query
- Provides loading/error states
- Handles caching and refetching
- Exposes simple interface to screens

**Screen Layer:**
- Uses hooks for data
- Focuses only on UI and user interaction
- No direct API calls
- Minimal business logic

**Component Layer:**
- Reusable, dumb components
- Receive data via props
- No API calls or business logic
- Focused on presentation

### State Management Strategy

**Server State (React Query):**
- Employee data
- Attendance records
- Advances
- Dashboard stats
- Cached and auto-synced

**Client State (Context):**
- Current user (shop owner)
- Authentication status
- Theme preferences (future)

**Local State (useState):**
- Form inputs
- Modal open/close
- UI toggles
- Temporary data

**Form State (React Hook Form):**
- All forms use React Hook Form
- Validation with Zod
- Better performance than controlled inputs

### Error Handling Philosophy
- Never crash the app
- Show user-friendly messages (not tech jargon)
- Log errors for debugging
- Graceful degradation
- Offline indicators

### Performance Considerations
- Use FlatList for long lists (virtualization)
- Optimize images (compress before upload)
- Cache API responses (React Query)
- Lazy load screens
- Minimize re-renders

---

## Security & Privacy

### Data Isolation
- Each shop sees only their own data
- Enforced at Appwrite permission level
- shopId in every query

### Authentication
- Secure session management (Appwrite handles)
- No password storage on device
- Auto-logout on token expiry

### Permissions (Appwrite)
- User-level permissions (Phase 1)
- Future: Role-based permissions (Phase 2)
- Read/Write access only to own shop data

### Input Validation
- Client-side validation (Zod)
- Server-side validation (Appwrite attributes)
- Sanitize user inputs

---

## Development Roadmap

### Week 1: Foundation & Auth
Setup project, configure Appwrite, build authentication flow, test end-to-end

### Week 2: Employee Management
Build employee CRUD operations, image upload, search functionality

### Week 3: Attendance System
Core time tracking feature, handle multiple check-ins, history view

### Week 4: Advances & Dashboard
Advance tracking, build dashboard with real-time updates

### Week 5: Polish & Testing
UI polish, error handling, testing on real devices, bug fixes

---

## Success Metrics (MVP)

### Functionality
- [ ] Shop owner can register and login
- [ ] Can add/edit/delete employees
- [ ] Can mark check-in/check-out
- [ ] Can handle multiple check-ins per day
- [ ] Dashboard shows real-time present employees
- [ ] Can record salary advances
- [ ] All data persists correctly

### Performance
- [ ] App loads in < 3 seconds
- [ ] Check-in takes < 2 taps
- [ ] No crashes during testing
- [ ] Works on Android and iOS

### User Experience
- [ ] Intuitive enough to use without training
- [ ] Clear feedback for all actions
- [ ] Error messages are helpful
- [ ] Offline indicator when no connection

---

## Future Vision (Beyond Phase 2)

### Multi-Shop Support
- One owner manages multiple shops
- Switch between shops in app

### Web Dashboard
- Desktop view for detailed reports
- Admin panel for shop management

### Analytics
- Business insights
- Employee performance metrics
- Attendance trends

### Integrations
- Export to accounting software
- Payroll system integration
- Biometric check-in (fingerprint/face)

### Monetization (If Expanding Beyond MVP)
- Free: Up to 10 employees
- Paid: Unlimited employees + advanced features
- Enterprise: Multi-shop + custom features

---

## Key Principles

1. **Simplicity Over Features** - Better to do 4 things well than 10 things poorly
2. **Mobile-First** - Designed for small screens and touch
3. **Real Business Needs** - Every feature solves an actual problem
4. **Data Integrity** - Never lose data, maintain history
5. **Fast Operations** - Common tasks should be instant
6. **Offline-Ready** (Future) - Should work without constant internet
7. **Scalable Architecture** - Easy to add Phase 2 features

---

## Important Technical Decisions

### Why Multiple Attendance Records Per Day?
Real-world scenario: Employee goes to lunch, runs an errand, leaves early. Each is a separate check-in/out. More accurate than single daily record.

### Why Soft Delete?
Never actually delete employees - maintain historical data integrity. Can always review past attendance even for ex-employees.

### Why Appwrite Over Firebase?
Open source, better pricing for small businesses, no vendor lock-in, cleaner API, built-in real-time.

### Why React Query?
Perfect for server state - handles caching, refetching, loading states automatically. Less boilerplate than Redux.

### Why Bottom Tabs Over Drawer?
Faster access, always visible, more familiar to users, better for primary navigation.

---

## Project Context for AI Assistance

When working with AI coding assistants on this project:

**Key Context to Provide:**
- We're building for small shop owners (non-technical users)
- Simplicity and speed are more important than features
- Multiple check-ins per day is a critical requirement
- Real-time dashboard updates are essential
- Using Appwrite (not Firebase or custom backend)
- Using pnpm (not npm/yarn)
- TypeScript strict mode
- React Query for server state
- No Redux or complex state management

**Common Requests:**
- "Build the [feature] screen following our service → hook → screen pattern"
- "Create an Appwrite service for [entity] with CRUD operations"
- "Add a custom hook using React Query for [feature]"
- "Help me debug why [specific issue] is happening"

**Architecture Patterns to Follow:**
- Services talk to Appwrite
- Hooks wrap services with React Query
- Screens use hooks for data
- Components are presentational
- Types are defined separately

---

**Last Updated**: 2025-11-06
**Version**: 1.0.0 (MVP Phase 1)
**Status**: Planning Complete, Ready for Development
