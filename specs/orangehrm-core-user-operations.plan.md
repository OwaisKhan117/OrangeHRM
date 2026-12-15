# OrangeHRM Demo Core User Operations Test Plan

## Application Overview

Functional test plan for the OrangeHRM OS 5.9.1 public demo. The inspected interface includes authentication, a dashboard, PIM employee records, My Info, Leave, Time and timesheets, Directory, and Buzz. Run each scenario independently in a fresh browser context using the publicly displayed demo credentials (Admin / admin123). The public demo is shared and may contain mutable or inconsistent data; use unique test records, avoid editing/deleting pre-existing records, and remove only data created by the current scenario. Permission visibility can vary by account. During exploration, Leave > Apply displayed 'No Leave Types with Leave Balance'; a successful leave request therefore requires an account with an eligible configured balance. The workspace seed file is tests/seed.spec.ts.

## Test Scenarios

### 1. Authentication and Dashboard

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in with the published demo credentials

**File:** `specs/authentication-dashboard.spec.ts`

**Steps:**
  1. Start from a signed-out fresh browser context and open https://opensource-demo.orangehrmlive.com/web/index.php/auth/login.
    - expect: The OrangeHRM login page is displayed with Username, Password, Login, and Forgot your password controls.
  2. Enter the publicly displayed username Admin and password admin123, then select Login.
    - expect: Authentication succeeds and the Dashboard page loads.
    - expect: The navigation and dashboard widgets render without an error page.

#### 1.2. Reject invalid and missing credentials

**File:** `specs/authentication-dashboard.spec.ts`

**Steps:**
  1. Start from a signed-out fresh browser context, leave both credential fields empty, and select Login.
    - expect: The user remains on the login page.
    - expect: Required-field validation is shown for the missing credentials.
  2. Enter an invalid username and password, then select Login.
    - expect: Authentication is rejected with a visible error message.
    - expect: The user remains signed out and protected dashboard content is not shown.

#### 1.3. Review dashboard widgets and navigate between modules

**File:** `specs/authentication-dashboard.spec.ts`

**Steps:**
  1. Sign in with the published demo credentials and inspect the Dashboard.
    - expect: Dashboard heading and available widgets such as Time at Work, My Actions, Quick Launch, leave status, and employee distribution are visible when data is available.
  2. Use the sidebar search to find a module such as Directory, open it, then use the Dashboard navigation item to return.
    - expect: Sidebar search filters or locates the requested module.
    - expect: The selected module opens and Dashboard navigation returns to the dashboard.

### 2. Employee Records (PIM)

**Seed:** `tests/seed.spec.ts`

#### 2.1. Search and filter the employee roster

**File:** `specs/pim-employee-records.spec.ts`

**Steps:**
  1. Sign in and open PIM > Employee List.
    - expect: Employee Information filters and the employee roster are displayed.
  2. Search for an existing employee using a known name or employee ID from the current roster, then select Search.
    - expect: Matching employee records appear and the result count is consistent with the rows shown.
  3. Search using a unique value that does not match any employee, then select Search.
    - expect: The result list shows no matching records without an application error.
  4. Select Reset.
    - expect: Search filters return to their default state and the roster is restored.

#### 2.2. Create and verify a new employee record

**File:** `specs/pim-employee-records.spec.ts`

**Steps:**
  1. Open PIM > Add Employee and enter unique test first and last names; leave optional fields at their defaults unless the form requires them.
    - expect: Required-field validation is clear when mandatory values are omitted.
    - expect: With required values supplied, the employee record can be saved.
  2. Save the new employee and note its generated employee ID.
    - expect: The employee profile opens or a success confirmation appears.
    - expect: The profile displays the entered name and generated employee ID.
  3. Return to Employee List and search for the unique test employee.
    - expect: The newly created employee appears in the filtered roster.
  4. Delete only the employee created by this scenario, confirming the deletion if prompted.
    - expect: The created record is removed and no pre-existing employee records are affected.

#### 2.3. Open and update an employee profile safely

**File:** `specs/pim-employee-records.spec.ts`

**Steps:**
  1. Open Employee List and select a dedicated test employee record, never a shared demo record.
    - expect: The employee profile opens with its available sections, including Personal Details, Contact Details, Emergency Contacts, Dependents, Job, and other configured tabs.
  2. Change one editable non-sensitive field to a unique test value and select Save.
    - expect: A success confirmation appears and the changed value remains visible after reload or revisiting the section.
  3. Restore the original field value and save.
    - expect: The profile returns to its starting value.

### 3. Employee Self-Service

**Seed:** `tests/seed.spec.ts`

#### 3.1. View and update personal contact details

**File:** `specs/self-service.spec.ts`

**Steps:**
  1. Sign in and open My Info > Personal Details; record current values for any field to be changed.
    - expect: The signed-in employee profile and available personal-information tabs are displayed.
  2. Open Contact Details, update one editable field with a valid test value, and select Save.
    - expect: A success confirmation appears and the new value is retained after revisiting the section.
  3. Restore the original value and save.
    - expect: The profile is restored to its original state.

#### 3.2. Validate required personal information

**File:** `specs/self-service.spec.ts`

**Steps:**
  1. Open My Info > Personal Details and clear a required field in a controlled test account.
    - expect: The form indicates the required field and does not silently accept invalid input.
  2. Attempt to save, then restore the field to a valid value.
    - expect: Save is blocked or field-level validation is displayed while required data is missing.
    - expect: The restored valid value can be saved.

### 4. Leave Management

**Seed:** `tests/seed.spec.ts`

#### 4.1. Apply for leave when an eligible balance is configured

**File:** `specs/leave-management.spec.ts`

**Steps:**
  1. Precondition: use a test employee with an active leave type and sufficient balance. Sign in, open Leave > Apply, and select an available leave type.
    - expect: The application form presents the leave type and remaining balance.
  2. Enter a valid future start and end date, provide any required comment, and submit the application.
    - expect: The request is accepted and a confirmation or pending status is shown.
  3. Open Leave > My Leave and locate the submitted request.
    - expect: The request displays the selected dates, leave type, duration, and expected pending status.
  4. Cancel or withdraw only the request created by this scenario if the demo permits it.
    - expect: The test request is removed or its status changes to the expected cancelled/withdrawn state.

#### 4.2. Handle unavailable leave balance and invalid dates

**File:** `specs/leave-management.spec.ts`

**Steps:**
  1. Sign in and open Leave > Apply using an account with no eligible leave balance.
    - expect: The page clearly reports that no leave types with leave balance are available and does not offer a submit action.
  2. If an eligible leave type is available in the test environment, attempt a request with a missing required date and then an end date earlier than the start date.
    - expect: Missing or invalid dates are rejected with visible validation and no leave request is created.

#### 4.3. Search the leave list and review request status

**File:** `specs/leave-management.spec.ts`

**Steps:**
  1. Open Leave > Leave List and inspect the available employee, date, leave type, and status filters.
    - expect: Leave-list filters, Search, and Reset controls are available.
  2. Search using a known employee or date range, then repeat with criteria that produce no results.
    - expect: Matching requests are listed when present; otherwise an explicit empty state is shown.
    - expect: No-result searches do not display stale rows from a previous query.
  3. Select Reset.
    - expect: The search criteria return to their defaults.

### 5. Time and Timesheets

**Seed:** `tests/seed.spec.ts`

#### 5.1. Review personal time and timesheet information

**File:** `specs/time-timesheets.spec.ts`

**Steps:**
  1. Sign in and use Dashboard Quick Launch > My Timesheet, or the Time module's Timesheets menu, to open the signed-in employee timesheet.
    - expect: The employee and week/period are identifiable and the timesheet grid or available records are displayed.
  2. Navigate between available time periods and inspect any existing entries without changing shared data.
    - expect: The selected period is reflected in the view and entries correspond to that period.

#### 5.2. Create, validate, and submit a timesheet

**File:** `specs/time-timesheets.spec.ts`

**Steps:**
  1. Open My Timesheet for a period available to the test employee and add a configured project/activity row.
    - expect: The row can be selected and daily time fields are available.
  2. Attempt submission with required project/activity or time values missing, then enter valid hours for one or more days and submit.
    - expect: Incomplete timesheet data is blocked with validation.
    - expect: Valid entries are totaled correctly and the timesheet is saved or submitted with the expected status.
  3. Reopen the same period and verify the submitted entries; cancel or remove only the test entries if permitted.
    - expect: Saved values persist and only the scenario's own test data is changed.

### 6. Employee Directory

**Seed:** `tests/seed.spec.ts`

#### 6.1. Find an employee in the directory

**File:** `specs/employee-directory.spec.ts`

**Steps:**
  1. Sign in and open Directory.
    - expect: Employee search filters and directory result cards are displayed.
  2. Search by a known employee name and, where available, department or job title; select Search.
    - expect: Matching employee cards show the correct employee identity and available job details.
  3. Search with a unique non-matching value, then select Reset.
    - expect: A clear no-records state appears for the non-matching query.
    - expect: Reset restores the default directory results.

### 7. Buzz Social Feed

**Seed:** `tests/seed.spec.ts`

#### 7.1. Publish and remove a text post

**File:** `specs/buzz-social-feed.spec.ts`

**Steps:**
  1. Sign in and open Buzz. Enter a unique, non-sensitive test message in What's on your mind? and select Post.
    - expect: The post is published under the signed-in employee and appears in the feed.
  2. Open the action menu for the post created by this scenario and delete it, confirming if prompted.
    - expect: The test post is removed and existing posts remain unchanged.

#### 7.2. Interact with a feed post

**File:** `specs/buzz-social-feed.spec.ts`

**Steps:**
  1. Open Buzz and like an existing post that is safe to modify, then open its comments and add a unique test comment.
    - expect: The like state/count updates and the comment appears on the intended post.
  2. Remove only the comment created by this scenario and undo the like if the interface supports it.
    - expect: The feed returns to its prior state without modifying other users' content.
  3. Switch between Most Recent Posts, Most Liked Posts, and Most Commented Posts.
    - expect: Each feed mode loads posts in the corresponding order or shows an appropriate empty state.
