# Practical No. 16 – React Lifecycle Methods

## How to Run
Using the existing `react-form` React project:
1. Copy `src/LifeCycleChild.js` and `src/App.js` into `react-form/src/`.
2. Run `npm start` inside `react-form`.
3. Open Browser DevTools → **Console** to observe `Component Mounted`, `Component Updated`, and `Component Unmounted`.

## Lifecycle Hook Mapping
| Lifecycle | React Hook |
|---|---|
| Mount | `useEffect(() => {}, [])` |
| Update | `useEffect(() => {})` |
| Unmount | `return () => {}` |
