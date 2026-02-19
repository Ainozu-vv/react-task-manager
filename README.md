# React Task Manager - Advanced Project with Complex Tests

A sophisticated task and project management application built with React, featuring advanced state management, complex testing patterns, and comprehensive error handling.

## Project Overview

This project demonstrates:
- **Advanced React patterns** (Context API, custom hooks)
- **Complex state management** with validation and error handling
- **Advanced testing practices** including:
  - Context testing
  - Circular dependency detection
  - Complex user workflows
  - Edge case handling
  - Async operation testing
  - Form validation testing
  - Component integration testing

## Features

### Task Management
- ✅ Create, read, update, delete tasks
- ✅ Task priorities (High, Medium, Low)
- ✅ Task status tracking (Active, Pending, Completed)
- ✅ Task dependencies with circular dependency detection
- ✅ Comments system with timestamps
- ✅ Advanced filtering and sorting
- ✅ Undo functionality

### Project Management
- ✅ Create and organize projects
- ✅ Assign tasks to projects
- ✅ Project overview and statistics

### Dashboard
- ✅ Overview statistics (Total, Completed, Active, High Priority tasks)
- ✅ Priority breakdown with progress bars
- ✅ Completion rate tracking
- ✅ Quick navigation

## Project Structure

```
src/
├── Components/
│   ├── NavBar.jsx (+ test)
│   ├── Dashboard/
│   │   └── Dashboard.jsx (+ test)
│   ├── Tasks/
│   │   ├── NewTaskForm.jsx (+ test)
│   │   ├── EditTaskForm.jsx (+ test)
│   │   ├── TaskList.jsx (+ test)
│   │   └── TaskDetail.jsx (+ test)
│   └── Projects/
│       ├── ProjectList.jsx (+ test)
│       └── NewProjectForm.jsx (+ test)
├── Contexts/
│   ├── TaskContext.jsx (+ advanced tests)
│   └── ProjectContext.jsx (+ advanced tests)
└── utils/
```

## Advanced Testing Features

### Context Tests (`TaskContext.test.jsx`)
- ✅ **Circular dependency detection**: Prevents cyclic task dependencies
- ✅ **Complex state transitions**: Task completion with dependency validation
- ✅ **Filter & Sort combinations**: Maintains state across multiple operations
- ✅ **Undo functionality**: Restores previous application state
- ✅ **Comment system**: Validates and manages task comments
- ✅ **Error handling**: Comprehensive error message validation

### Component Tests
- ✅ **Form validation**: Multiple validation rules and error states
- ✅ **User workflows**: Complex multi-step user interactions
- ✅ **Navigation**: Router integration and navigation testing
- ✅ **Accessibility**: Label associations and semantic HTML
- ✅ **Edge cases**: Empty states, error states, loading states

### Integration Tests
- ✅ **Provider composition**: Multiple context providers
- ✅ **Context integration**: Cross-context operations
- ✅ **Component interactions**: Complex component workflows

## Key Test Cases

### Task Dependency Tests
```javascript
// Circular dependency detection
- Should prevent circular dependencies
- Should handle deeply nested circular dependencies
- Should validate dependency requirements for task completion
```

### Form Validation Tests
```javascript
// Multiple validation levels
- Empty field validation
- Minimum length validation
- Date validation (no past dates)
- Real-time error clearing
- Successful submission workflows
```

### Filter & Sort Tests
```javascript
// Complex state combinations
- Filter by status with sorting
- Maintain sort when changing filters
- Handle rapid filter/sort changes
- Correct initial values
```

## Dependencies

Main dependencies:
- **React 19.1.1**: UI framework
- **React Router 7.12.0**: Client-side routing
- **Tailwind CSS 4.1.18**: Styling
- **Axios 1.13.2**: HTTP client (prepared for API integration)

Testing dependencies:
- **Jest 30.2.0**: Test runner
- **@testing-library/react**: React component testing
- **@testing-library/user-event**: User interaction simulation

## Installation

```bash
cd react-task-manager
npm install
```

## Scripts

```bash
# Development
npm run dev

# Build
npm run build

# Testing
npm test                  # Run all tests
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Generate coverage report

# Linting
npm run lint            # Run ESLint
```

## Testing Strategy

### Unit Tests
- Individual component rendering
- Function logic validation
- Props handling

### Integration Tests
- Component interactions
- Context integration
- Navigation flows

### Advanced Tests
- Circular dependency detection
- Complex filtering/sorting combinations
- Task dependency validation
- Error handling edge cases
- Undo/redo functionality

## Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test TaskContext.test.jsx

# Run with coverage
npm test --coverage

# Run in watch mode
npm test -- --watch
```

## Key Advanced Examples

### 1. Circular Dependency Detection
The TaskContext includes sophisticated algorithm to detect circular dependencies:
```javascript
const checkCircularDep = (id, depId, tasks) => {
  const task = tasks.find((t) => t.id === depId);
  if (!task) return false;
  
  if (task.dependencies.includes(id)) return true;
  
  return task.dependencies.some((dep) => 
    checkCircularDep(id, dep, tasks)
  );
};
```

### 2. Complex Filtering & Sorting
Combination of multiple filter and sort options:
```javascript
const getFilteredAndSortedTasks = useCallback(() => {
  let filtered = state.tasks;
  
  // Apply filter
  // Apply sort based on multiple criteria
  // Return optimized result
}, [state.tasks, state.filter, state.sort]);
```

### 3. Form Validation with Real-time Feedback
Multiple validation rules with error clearing:
```javascript
const validateForm = () => {
  const errors = {};
  // Complex validation logic
  // Real-time error updating
  return Object.keys(errors).length === 0;
};
```

## test Coverage Targets

- **Components**: 80%+ coverage
- **Contexts**: 90%+ coverage
- **Utils**: 85%+ coverage
- **Overall**: 85%+ coverage

## Development Tips

1. **Run tests in watch mode** during development for quick feedback
2. **Check coverage reports** to identify untested code paths
3. **Use React DevTools** to inspect context state
4. **Test behavior, not implementation** details

## Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Real-time collaboration
- [ ] Task scheduling
- [ ] Advanced analytics
- [ ] Export/import functionality
- [ ] Dark mode support

## Best Practices Demonstrated

✅ **Component Design** - Reusable, testable components  
✅ **State Management** - Context API with validation  
✅ **Error Handling** - Comprehensive error messages  
✅ **Testing** - Unit, integration, and advanced tests  
✅ **Accessibility** - Semantic HTML and labels  
✅ **Code Organization** - Clear folder structure  
✅ **Validation** - Multi-level validation patterns  
✅ **User Feedback** - Error states and success states  

## License

MIT

---

**This is an advanced educational project demonstrating production-level React patterns and testing practices.**
