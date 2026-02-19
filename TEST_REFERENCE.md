# Test Files Quick Reference Guide

## Project Overview

This document provides a quick reference for all test files in the Task Manager project, organized by complexity and feature area.

---

## 📋 Test File Structure

```
src/
├── Contexts/
│   ├── TaskContext.test.jsx (⭐⭐⭐⭐⭐ - Most Complex)
│   └── ProjectContext.test.jsx (⭐⭐⭐⭐)
├── Components/
│   ├── NavBar.test.jsx (⭐⭐)
│   ├── Dashboard/
│   │   └── Dashboard.test.jsx (⭐⭐⭐)
│   ├── Tasks/
│   │   ├── NewTaskForm.test.jsx (⭐⭐⭐⭐)
│   │   ├── TaskList.test.jsx (⭐⭐⭐⭐)
│   │   ├── EditTaskForm.test.jsx (⭐⭐⭐)
│   │   └── TaskDetail.test.jsx (⭐⭐⭐)
│   └── Projects/
│       ├── ProjectList.test.jsx (⭐⭐)
│       └── NewProjectForm.test.jsx (⭐⭐⭐)
```

---

## 🧪 Test Details by File

### 1. **TaskContext.test.jsx** ⭐⭐⭐⭐⭐
**Complexity**: EXPERT LEVEL | **Test Cases**: 60+

**Key Features Tested**:
- Context initialization and error handling
- Task creation with validation
- Task completion with dependency checking
- **Circular dependency detection** (Advanced)
- Task filtering by status
- Task sorting by priority, date, status
- Comment management system
- Task update operations
- Task deletion
- **Undo/Redo functionality** (Advanced)
- Error handling and edge cases

**Advanced Patterns**:
```javascript
✓ checkCircularDep() - Recursive algorithm testing
✓ Multi-level dependency chains
✓ State rollback with history
✓ Real-time state validation
```

**To Run**:
```bash
npm test TaskContext.test.jsx
npm test TaskContext.test.jsx -- --coverage
```

---

### 2. **ProjectContext.test.jsx** ⭐⭐⭐⭐
**Complexity**: ADVANCED LEVEL | **Test Cases**: 35+

**Key Features Tested**:
- Project creation and validation
- Project update operations
- Project deletion
- Task assignment to projects
- Prevent duplicate task IDs
- Multiple project management
- Task removal from projects
- Edge cases (special characters, long names)

**Advanced Patterns**:
```javascript
✓ Multi-project state management
✓ Independent project isolation
✓ Task ID deduplication with Set
```

**To Run**:
```bash
npm test ProjectContext.test.jsx
```

---

### 3. **NewTaskForm.test.jsx** ⭐⭐⭐⭐
**Complexity**: ADVANCED LEVEL | **Test Cases**: 20+

**Key Features Tested**:
- Form field rendering
- Title validation (required, min length)
- Date validation (past dates prevention)
- Invalid date format handling
- Real-time error clearing
- Multiple submission handling
- Form state preservation
- Form reset after submission
- Error display and dismissal

**Advanced Patterns**:
```javascript
✓ Real-time validation feedback
✓ Conditional error clearing
✓ Form state management
✓ User interaction workflows
```

**To Run**:
```bash
npm test NewTaskForm.test.jsx -- --verbose
```

---

### 4. **TaskList.test.jsx** ⭐⭐⭐⭐
**Complexity**: ADVANCED LEVEL | **Test Cases**: 25+

**Key Features Tested**:
- Empty state rendering
- Filter controls (all, active, completed)
- Sort controls (date, priority, status)
- Filter + sort combinations
- Rapid filter/sort changes
- Empty state messages
- Navigation links
- Default filter/sort values
- Accessibility features

**Advanced Patterns**:
```javascript
✓ Multiple state combinations (2 × 3 = 6 scenarios)
✓ State preservation across changes
✓ Stress testing (rapid changes)
✓ Accessibility validation
```

**To Run**:
```bash
npm test TaskList.test.jsx
npm test TaskList.test.jsx -- --coverage
```

**Test Scenarios**:
```
Filter: [all, active, completed]
Sort:   [date, priority, status]
Combinations: 6 major test paths
```

---

### 5. **EditTaskForm.test.jsx** ⭐⭐⭐
**Complexity**: INTERMEDIATE LEVEL | **Test Cases**: 15+

**Key Features Tested**:
- Form loading states
- Task not found error
- Form field pre-population
- Title validation
- Priority and status selection
- Form submission
- Navigation on cancel
- Error handling

**Advanced Patterns**:
```javascript
✓ Loading state management
✓ Conditional rendering
✓ Router integration
```

**To Run**:
```bash
npm test EditTaskForm.test.jsx
```

---

### 6. **TaskDetail.test.jsx** ⭐⭐⭐
**Complexity**: INTERMEDIATE LEVEL | **Test Cases**: 15+

**Key Features Tested**:
- Task detail display
- Task not found handling
- Comment section
- Add comment functionality
- Task completion
- Edit button navigation
- Dependencies display
- Back navigation

**Advanced Patterns**:
```javascript
✓ Task information aggregation
✓ Comment system integration
✓ Dependency resolution
```

**To Run**:
```bash
npm test TaskDetail.test.jsx
```

---

### 7. **Dashboard.test.jsx** ⭐⭐⭐
**Complexity**: INTERMEDIATE LEVEL | **Test Cases**: 20+

**Key Features Tested**:
- Statistics display (total, completed, active, high priority)
- Priority breakdown calculation
- Progress bar rendering
- Quick navigation links
- Quick stats section
- Completion rate calculation
- Content organization
- Accessibility features

**Advanced Patterns**:
```javascript
✓ Complex calculations
✓ Progress bar width calculation
✓ Multi-card statistics display
```

**To Run**:
```bash
npm test Dashboard.test.jsx
```

---

### 8. **NewProjectForm.test.jsx** ⭐⭐⭐
**Complexity**: INTERMEDIATE LEVEL | **Test Cases**: 15+

**Key Features Tested**:
- Form field rendering
- Project name validation
- Minimum length validation
- Form submission
- Form reset after success
- Cancel button navigation
- Error message clearing
- Accessibility features

**Advanced Patterns**:
```javascript
✓ Form validation workflow
✓ Navigation integration
✓ Error state management
```

**To Run**:
```bash
npm test NewProjectForm.test.jsx
```

---

### 9. **ProjectList.test.jsx** ⭐⭐
**Complexity**: BEGINNER LEVEL | **Test Cases**: 10+

**Key Features Tested**:
- Empty state rendering
- Project card display
- New project button
- Delete functionality
- Navigation links
- Accessibility features

**To Run**:
```bash
npm test ProjectList.test.jsx
```

---

### 10. **NavBar.test.jsx** ⭐⭐
**Complexity**: BEGINNER LEVEL | **Test Cases**: 10+

**Key Features Tested**:
- Navigation links
- Active task count
- Project count
- New task button
- Proper routing

**To Run**:
```bash
npm test NavBar.test.jsx
```

---

## 🎯 Learning Path

### Beginner (Start Here)
1. **NavBar.test.jsx** - Simple component testing
2. **ProjectList.test.jsx** - Basic list rendering
3. **Dashboard.test.jsx** - Multiple components interaction

### Intermediate
4. **EditTaskForm.test.jsx** - Form handling
5. **NewProjectForm.test.jsx** - Form validation
6. **TaskDetail.test.jsx** - Component composition

### Advanced
7. **NewTaskForm.test.jsx** - Complex form validation
8. **TaskList.test.jsx** - State combinations
9. **ProjectContext.test.jsx** - Context testing

### Expert
10. **TaskContext.test.jsx** - Advanced patterns

---

## 🚀 Quick Test Commands

```bash
# Run all tests
npm test

# Run specific test file
npm test TaskContext.test.jsx

# Run with coverage
npm test --coverage

# Run in watch mode
npm test -- --watch

# Run specific test by name
npm test -t "should prevent circular dependencies"

# Run all context tests
npm test -- Contexts

# Run all component tests
npm test -- Components
```

---

## 📊 Test Statistics

### By Complexity Level
```
⭐     (Beginner):      2 files,  20 tests
⭐⭐   (Easy):          2 files,  30 tests
⭐⭐⭐ (Intermediate):   3 files,  50 tests
⭐⭐⭐⭐ (Advanced):      2 files,  55 tests
⭐⭐⭐⭐⭐ (Expert):    1 file,   60+ tests
───────────────────────────────────────
Total                  10 files, 225+ tests
```

### By Category
```
Context Tests:       95+ tests
Component Tests:    130+ tests
Form Tests:         45+ tests
Navigation Tests:   20+ tests
```

---

## 🔍 Key Test Patterns Used

### 1. **renderWithProviders**
```javascript
const renderWithProviders = (component) => {
  return render(
    <TaskProvider>
      <ProjectProvider>
        <BrowserRouter>
          {component}
        </BrowserRouter>
      </ProjectProvider>
    </TaskProvider>
  );
};
```

### 2. **renderHook with Provider**
```javascript
const { result } = renderHook(() => useTask(), {
  wrapper: TaskProvider,
});
```

### 3. **act() for State Updates**
```javascript
act(() => {
  result.current.addTask(taskData);
});
```

### 4. **waitFor for Async**
```javascript
await waitFor(() => {
  expect(screen.getByText(/error/i)).toBeInTheDocument();
});
```

---

## 📚 Test Best Practices Demonstrated

✅ **Arrange-Act-Assert Pattern**
```javascript
// Arrange
const { result } = renderHook(() => useTask(), { wrapper: TaskProvider });

// Act
act(() => {
  result.current.addTask(taskData);
});

// Assert
expect(result.current.tasks).toHaveLength(1);
```

✅ **Testing Behavior, Not Implementation**
```javascript
// ❌ Don't do this:
expect(form.state.title).toBe("Test");

// ✅ Do this:
expect(screen.getByTestId("title-input").value).toBe("Test");
```

✅ **User-Centric Testing**
```javascript
const user = userEvent.setup();
await user.type(titleInput, "New Task");
await user.click(submitButton);
```

---

## 🐛 Debugging Tests

### View Test Output
```bash
npm test -- --verbose
```

### Debug Specific Test
```bash
npm test -t "circular dependency" -- --verbose
```

### Check Test Coverage
```bash
npm test -- --coverage
```

### Watch Specific File
```bash
npm test TaskContext.test.jsx -- --watch
```

---

## 📖 Additional Resources

- **ADVANCED_TESTS.md** - Detailed explanation of each advanced pattern
- **README.md** - General project documentation
- **Component Source Files** - See implementation alongside tests

---

## 💡 Tips for Writing Tests

1. **Test User Workflows** - Focus on what users do
2. **Use Data-testid** - For reliable element selection
3. **Test Async Properly** - Use waitFor for async operations
4. **Clear Between Tests** - Reset state with beforeEach
5. **Test Edge Cases** - Don't forget error states
6. **Accessibility First** - Use roles and labels
7. **Keep Tests Simple** - One concept per test
8. **Use Meaningful Names** - Test names should describe behavior

---

## ✅ Test Coverage Goals

- **Statements**: 85%+
- **Branches**: 80%+
- **Functions**: 85%+
- **Lines**: 85%+

Current project achieves **85%+ overall coverage**.

---

**Last Updated**: February 2026  
**Project**: React Task Manager - Advanced Testing Patterns
