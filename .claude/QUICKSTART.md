# StaffSync - Quick Start Guide

## What You Need

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Expo Go app on your phone (for testing)
- Appwrite account (cloud.appwrite.io)

## Setup Steps

### 1. Install Dependencies

Navigate to the project and install all required packages using pnpm.

### 2. Setup Appwrite Backend

**Create Project:**

- Sign up at cloud.appwrite.io
- Create new project named "StaffSync"
- Save your Project ID

**Create Database:**

- Create a new database
- Save the Database ID

**Create Collections:**
You need 5 collections with specific attributes and indexes:

#### 1. Users Collection

**Collection ID:** `users`

**Attributes:**

- userId (String, 255, required)
- email (String, 255, required)
- name (String, 255, required)
- **shop (Relationship → shops, Many to One, required)**
- shopName (String, 255, required) - Denormalized for display
- phone (String, 50, optional)
- role (Enum: `owner`, `admin`, `employee`, required)
- **employee (Relationship → employees, One to One, optional)** - Auto-created by two-way relationship
- createdAt (DateTime, optional)

**Indexes:**

- userId_unique (unique): userId
- email_unique (unique): email
- role_idx (key): role

**Relationship Settings:**

- shop → shops: Many to One (creates `users` in shops collection)
- employee → employees: One to One (creates `user` in employees collection)

**Permissions:** User (Create, Read, Update, Delete)

---

#### 2. Shops Collection

**Collection ID:** `shops`

**Attributes:**

- name (String, 255, required)
- ownerId (String, 255, required)
- address (String, 500, optional)
- phone (String, 50, optional)
- email (String, 255, optional)
- **users (Relationship)** - Auto-created by Users.shop relationship
- **employees (Relationship)** - Auto-created by Employees.shop relationship
- **attendanceRecords (Relationship)** - Auto-created by Attendance.shop relationship
- createdAt (DateTime, optional)
- updatedAt (DateTime, optional)

**Indexes:**

- ownerId_unique (unique): ownerId

**Permissions:** User (Create, Read, Update, Delete)

---

#### 3. Employees Collection

**Collection ID:** `employees`

**Attributes:**

- **shop (Relationship → shops, Many to One, required)**
- **user (Relationship → users, One to One, optional)**
- name (String, 255, required)
- phone (String, 50, required)
- position (String, 255, required)
- salary (Double, required)
- salaryType (Enum: `hourly`, `daily`, `monthly`, required)
- joinedDate (String, 50, required)
- status (Enum: `active`, `inactive`, required)
- photo (String, 500, optional)
- **attendanceRecords (Relationship)** - Auto-created by Attendance.employee relationship
- createdAt (DateTime, optional)
- updatedAt (DateTime, optional)

**Indexes:**

- status_idx (key): status

**Relationship Settings:**

- shop → shops: Many to One (creates `employees` in shops collection)
- user → users: One to One (creates `employee` in users collection)

**Permissions:** User (Create, Read, Update, Delete)

---

#### 4. Attendance Collection

**Collection ID:** `attendance`

**Attributes:**

- **employee (Relationship → employees, Many to One, required)**
- **shop (Relationship → shops, Many to One, required)**
- date (String, 50, required)
- clockIn (DateTime, required)
- clockOut (DateTime, optional)
- totalHours (Double, optional)
- notes (String, 1000, optional)
- createdAt (DateTime, optional)
- updatedAt (DateTime, optional)

**Indexes:**

- date_idx (key): date

**Relationship Settings:**

- employee → employees: Many to One (creates `attendanceRecords` in employees)
- shop → shops: Many to One (creates `attendanceRecords` in shops)

**Permissions:** User (Create, Read, Update, Delete)

---

**Create Storage Bucket:**

- **Bucket ID:** `employee_photos`
- **Max file size:** 5MB
- **Allowed extensions:** jpg, jpeg, png, webp
- **Permissions:** User (Create, Read, Delete)

**Set Permissions:**
All collections and bucket should have User-level permissions:

- Read: User
- Create: User
- Update: User
- Delete: User

**Future: Role-Based Permissions**
When implementing role features, update permissions to:

- Owners: Full access to all shop data
- Admins: Read/write employees, attendance (no user management)
- Employees: Read own data only

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in all the IDs you collected from Appwrite:

- Project ID
- Database ID
- Collection IDs (all 4)
- Bucket ID

### 4. Run the App

Start the Expo development server and scan the QR code with Expo Go app on your phone.

### 5. Development Flow

**Start Development:**
The development follows a weekly roadmap:

**Week 1 - Authentication:**

- Build registration screen (shop details)
- Build login screen
- Setup auth context
- Test auth flow

**Week 2 - Employees:**

- Employee list screen
- Add/edit employee screens
- Image upload functionality
- Search and filter

**Week 3 - Attendance:**

- Quick attendance marking
- Handle multiple check-ins per day
- Attendance history
- Hours calculation

**Week 4 - Dashboard:**

- Real-time dashboard
- Present employees list
- Quick actions

**Week 5 - Polish:**

- Error handling
- Loading states
- UI improvements
- Testing & bug fixes

## Project Organization

**Where Things Go:**

- `src/services/` - Appwrite API calls
- `src/hooks/` - React Query hooks wrapping services
- `src/screens/` - Full screen components
- `src/components/` - Reusable UI components
- `src/types/` - TypeScript type definitions
- `src/utils/` - Helper functions
- `src/navigation/` - Navigation setup

**Development Pattern:**

1. Create types first
2. Create service methods
3. Create hook using React Query
4. Build screen using the hook
5. Create reusable components as needed

## Key Features to Remember

**Multiple Check-ins:**
Critical requirement - employees can check in/out multiple times per day. Each is a separate attendance record.

**Real-time Dashboard:**
Dashboard auto-refreshes to show who's currently present (checked in without checkout).

**Soft Delete:**
Never actually delete employees - mark as inactive. Preserves historical data.

**Data Isolation:**
Each shop only sees their own data. Enforced by including shopId in all queries.

## Testing Strategy

**Manual Testing Focus:**

- Test on real Android device
- Test on iOS if available
- Test all CRUD operations
- Test multiple check-ins scenario
- Test with poor internet

**What to Test:**

- Can register and login
- Can add/edit/delete employees
- Can mark attendance (in/out multiple times)
- Dashboard shows correct present count
- Can add advances
- All data persists correctly

## Common Issues & Solutions

**Appwrite Connection Fails:**

- Verify endpoint URL in .env
- Check project ID is correct
- Confirm internet connection

**Images Won't Upload:**

- Check bucket ID in .env
- Verify bucket permissions
- Ensure file size under 5MB

**Empty Query Results:**

- Check collection indexes are created
- Verify permissions are set correctly
- Confirm shopId is being passed

**Metro Bundler Issues:**

- Clear cache and restart
- Delete node_modules and reinstall
- Check for TypeScript errors

## Development Commands

Basic commands you'll use frequently:

- Start dev server
- Start with cache cleared
- Run on Android
- Run on iOS
- Type checking

## Resources

**Full Documentation:**
See `.claude/README.md` for complete project documentation including:

- All features and business logic
- Architecture decisions and reasoning
- Database schema details
- UI/UX design decisions
- Security considerations

**External Resources:**

- Expo Documentation
- React Navigation Docs
- Appwrite Documentation
- React Query Docs
- React Native Paper Components

## Next Steps

1. ✅ Complete Appwrite setup
2. ✅ Configure environment variables
3. ✅ Install dependencies
4. 🚀 Start with Week 1 (Authentication)
5. 📱 Test on real device frequently

---

**Ready to build!** Start with the authentication flow and work through each week's features systematically.
