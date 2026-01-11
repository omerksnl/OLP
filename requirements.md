# Software Requirements Specification (SRS)
## Online Learning Planner (OLP) System

---

## Table of Contents
1. [Course Selection](#srs-olp-001)
2. [Table Visualization](#srs-olp-002)
3. [Course Suggestions](#srs-olp-003)
4. [Course Catalog](#srs-olp-004)
5. [Graduation Requirements](#srs-olp-005)
6. [User Authentication](#srs-olp-006)
7. [Save Plans](#srs-olp-007)
8. [Export Plans](#srs-olp-008)

---

## SRS-OLP-001: Course Selection

### Description
Students can select courses they want to include in their course program.

### Functional Requirements
- **Course Search Input**: There will be an input field labeled "Write the course ID"
- **Search Behavior**: 
  - When a course ID is typed, the system displays all courses matching that ID
  - If no courses match, no courses are displayed (no error message)
  - ID matching must be exact (perfect match required)
  - Example: Typing "CS101" shows THE course with ID "CS101"
- **Course Display**: Matching courses appear below the input field
- **Add Course**: 
  - Each displayed course has an "Add" button on the right
  - Clicking "Add" visually adds the course to the "Selected Courses" section
  - Once added, the course is removed from the search results and cannot be added again
- **Selected Courses Section**:
  - Displays all selected courses
  - Each course has a "Remove" button on the right
  - Clicking "Remove" removes the course from "Selected Courses" and makes it available for selection again
  - Visual indication shows which courses are in "Selected Courses"
- **Persistence**: Selected courses persist across page refreshes (stored in browser session storage, reset after session ends)

### Sub-Requirements

#### SRS-OLP-001.4: Credit Limit Warning
- **Trigger**: After adding a course to "Selected Courses"
- **Condition**: If total credits exceed the student's credit limit
- **Action**: Display warning pop-up (e.g., "Credit limit exceeded")
- **Behavior**: 
  - User can proceed despite warning
  - User cannot create a table if credit limit is exceeded (system checks during table creation)
  - Warning shows total credits only (not per-course breakdown)
- **Default Limit**: 30 credits if user is not logged in

#### SRS-OLP-001.5: Prerequisites Display
- **Location**: Prerequisites section next to "Selected Courses" section
- **Content**: Displays all prerequisites needed for all selected courses (unique list - each prerequisite appears only once even if multiple courses require it)
- **Behavior**:
  - Updates dynamically as courses are added/removed from "Selected Courses"
  - Prerequisites are clickable to view course details
  - System only informs user (does not block course selection)
  - No special highlighting for missing prerequisites (informational only)

---

## SRS-OLP-002: Table Visualization

### Description
OLP enables users to visualize combinations of selected courses as weekly schedule tables.

### Functional Requirements
- **Table Generation**:
  - Button labeled "Create Plan" generates tables
  - System generates all valid combinations first, then randomly selects 6 (no prioritization)
  - If more than 6 combinations exist, system randomly selects 6 from all valid combinations
  - Tables are weekly schedules
- **Table Format**:
  - Days of week displayed on top (columns)
  - Hours displayed on left (rows)
  - Course names displayed in the middle cells
- **Table Display**:
  - Combinations displayed as tabs (Table 1, Table 2, etc.)
  - Each tab has a "Remove" button
  - Clicking "Remove" permanently removes that combination
  - Removed combinations are not considered in SRS-OLP-003 (course suggestions)
- **Save Functionality**:
  - Each table tab has a "Save" button
  - Saving saves that specific table (used for SRS-OLP-007 and SRS-OLP-008)
- **No Valid Combinations**:
  - If no valid combinations exist, display pop-up: "A Weekly program couldn't be generated with these selected courses. Please reconsider the courses you want to take"
  - Table section remains blank
- **Regeneration**:
  - If user clicks "Create Plan" again, all previous tables are permanently removed
  - New tables are generated based on current "Selected Courses"

### Sub-Requirements

#### SRS-OLP-002.1: Co-requisites
- **Automatic Addition**: System automatically adds co-requisites to tables
- **Display**: Co-requisites appear in tables but NOT in "Selected Courses" section
- **Behavior**:
  - Co-requisites are treated as selected courses during table generation
  - If a co-requisite conflicts with other courses, that table is invalid and not displayed (one conflict is enough to invalidate the table)
  - Example: PHYS101 has co-requisite PHYS-101L (0 credits) - PHYS-101L must be added to table if PHYS101 is selected
  - Note: No course has multiple co-requisites in the system
- **User Control**: Users cannot manually remove co-requisites from tables

#### SRS-OLP-002.2: Total Credit Display
- **Location**: Under each created table
- **Format**: Plain text display "Plan Total Credit: [number]"
- **Calculation**: Includes all credit-bearing courses (co-requisites with 0 credits do not affect total)
- **Note**: To modify a table, user must remove courses from "Selected Courses" and regenerate tables

### Table Generation Criteria
- **Time Conflicts**: No overlapping time slots
- **Credit Limit**: Total credits must not exceed student's credit limit
- **Prerequisites**: Only informational (not enforced during generation)

---

## SRS-OLP-003: Course Suggestions

### Description
OLP suggests courses that fit the student's program.

### Functional Requirements
- **Suggestion Button**: Button labeled "Suggest Course"
- **Display**: Shows up to 10 courses that can be added to the plan
- **Behavior**: 
  - Suggestions are displayed visually (not added automatically)
  - User must add suggested courses using normal method (write ID, add)
- **Suggestion Criteria** (SRS-OLP-003.1):
  1. Student has enough credits (selected courses + suggested course must be within limit)
  2. Course does not overlap with other courses in one or more tables
  3. System does NOT check: major matching, prerequisites, or other constraints
- **Suggestion Format**:
  - Plain text display
  - Format: "Course with ID: [courseID] can be fit into Table [tableID]"
  - If course fits multiple tables, display all: "Course with ID: [courseID] can be fit into Table 1, 2, 3..."
  - No course description or additional details
- **Selection Method**: 
  - If more than 10 courses match criteria, system randomly selects 10
  - Random selection allows users to click multiple times (like a roulette) to see different suggestions
- **Search Integration**: Users can check prerequisites and details of suggested courses by searching them in "Search Courses" tab

---

## SRS-OLP-004: Course Catalog

### Description
OLP provides a searchable and filterable catalog of all courses offered at Ozyegin University.

### Functional Requirements
- **Display**: Shows all courses initially
- **Layout**: 3 rows × 10 columns grid format
- **Default View**: Shows courses from current semester
- **Course Information**: Full course details available (will be provided in data)

### Sub-Requirements

#### SRS-OLP-004.2: Filtering
- **Filter Options**:
  1. Given semester (semester selector)
  2. Faculty
  3. Course Code (advanced search/autocomplete)
- **Filter Behavior**: Multiple filters can be applied simultaneously
- **Default**: If semester not specified, show current semester courses

#### SRS-OLP-004.3: Semester Display
- Shows courses from current semester if semester is not specified in filter
- Older semesters shown only if specified in filters

---

## SRS-OLP-005: Graduation Requirements

### Description
Users can check their graduation requirements based on their major and minor.

### Functional Requirements
- **Data Source**: Requirements determined from university website data (predefined list per major/minor)
- **Display**: 
  - All courses needed to graduate are displayed
  - If user has multiple majors, all required courses from all majors are displayed
  - Every user has at least 1 major (section never empty if user is logged in)
- **Checkboxes**: 
  - Each required course has a checkbox
  - User can check/uncheck courses as they complete them
- **Persistence**: Checked/unchecked status persists across sessions (saved when user logs in)
- **Save Button**: "Save" button under all courses in "Graduation Plan" section for easier saving
- **Completion**: When all boxes are checked, system displays "Congratulations" pop-up
- **Manual Addition**: Users cannot manually add courses to graduation checklist (only predefined courses)
- **Major/Minor Changes**: 
  - If user changes major/minor, all check data resets
  - New set of courses appears in "Graduation Check" based on new major/minor

---

## SRS-OLP-006: User Authentication

### Description
Students can login/sign in with their student ID, password, major/minor, and credit limit.

### Functional Requirements
- **Optional Login**: 
  - Users do not need to log in to use the website
  - If not logged in: blank "Graduation Check" tab and 30 credit limit presumed
- **Login Information**:
  - Student ID
  - Password
  - Major(s)
  - Minor(s)
  - Credit limit (per semester, range: 30-64 credits)

### Sub-Requirements

#### SRS-OLP-006.1: First Use / Registration
- **Prompt**: Classic login form displayed
- **Required Information**: Student ID, password, major(s), minor(s), semester credit limit
- **Optional Registration**: Users can choose "Continue without logging in" button
- **Registration Timing**: Users can register later (not required immediately)
- **Password Requirements**: Default password requirements (not highly secure, standard defaults)

#### SRS-OLP-006.2: Subsequent Sessions
- **Login**: Users enter Student ID and password to load previously saved profile
- **Loaded Data**: 
  - Previously saved graduation checks
  - Previously saved plans
  - Selected courses are NOT loaded (reset on each session)
- **Error Handling**: If login fails, display error message
- **Password Reset**: Password reset mechanism should be available (to be implemented)

#### SRS-OLP-006.3: Profile Editing
- **Location**: Separate "Profile" tab
- **Editable Fields**: Major, minor, and credit limit can be edited at any time
- **Impact**: If major/minor changes, graduation requirements update automatically

### Logout
- Users can log out
- On logout: Selected courses are cleared
- Saved data (graduation checks, plans) is stored and persists

---

## SRS-OLP-007: Save Plans

### Description
OLP allows students to save multiple tables for future semesters or alternative course programs.

### Functional Requirements
- **Save Action**: User clicks "Save" button under a created table
- **Storage**: Saved table is added to "My Plans" section
- **Naming**: User can change the name of saved plan
- **Multiple Saves**: User can save the same table multiple times with different names
- **Viewing**: 
  - Clicking a saved plan shows the same table as when it was created (full weekly schedule with same format and information)
  - Table content cannot be edited (read-only)
- **Deletion**: Saved plans can be deleted (SRS-OLP-007.2)

### Sub-Requirements

#### SRS-OLP-007.2: View and Delete Plans
- Users can view previously saved plans
- Users can delete previously saved plans

---

## SRS-OLP-008: Export Plans

### Description
OLP allows students to export their saved plan as a PDF.

### Functional Requirements
- **Export Content**: PDF can include:
  - Weekly schedule table (required)
  - Student name/ID (optional)
  - Semester information (optional)
  - Date of export (optional)
  - Course details: IDs, names, credits (optional)
- **Export Scope**: Single saved plan per export
- **Format**: PDF format matches the on-screen table display for the schedule portion

---

## Application Structure

### Tab Organization

#### Home Tab
Contains:
- SRS-OLP-001: Course Selection
- SRS-OLP-002: Table Visualization
- SRS-OLP-003: Course Suggestions

#### Search Courses Tab
Contains:
- SRS-OLP-004: Course Catalog

#### Graduation Check Tab
Contains:
- SRS-OLP-005: Graduation Requirements

#### Login Tab
Contains:
- SRS-OLP-006: User Authentication

#### My Plans Tab
Contains:
- SRS-OLP-007: Save Plans
- SRS-OLP-008: Export Plans

#### Profile Tab
Contains:
- SRS-OLP-006.3: Profile Editing

---

## Technical Specifications

### Data Source
- Course data obtained from school database (Excel format)
- Data is static (not real-time updates)

### Planning Scope
- Users can plan for current semester only (not multiple semesters simultaneously)

### Course Capacity
- System does not check if courses are full (only time conflicts and credit limits)

### Platform Requirements
- Web-based application
- Should work on mobile devices but primarily designed for desktop use
- Browser compatibility: Standard web browsers

### Error Handling

#### Table Generation Failure
- If system fails to generate tables:
  - Table section remains blank
  - Display error pop-up message

#### Data Unavailability
- If course data is unavailable:
  - Display pop-up message indicating data unavailability

---

## Notes

- OLP and System refer to the same application
- All tabs are accessible from the top navigation
- Selected courses are session-based (stored in browser session storage, cleared on logout or session end, not persisted across sessions)
- Saved plans and graduation checks are user-specific and persist across sessions (stored server-side)
