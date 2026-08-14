# Pomodoro Timer

A focused, browser-based Pomodoro timer with work, short-break, and long-break cycles.

## Features

- 25-minute work, 5-minute short break, and 15-minute long break modes
- Start, pause, resume, and reset controls
- Automatic work/break transitions, with a long break after every four work sessions
- Completed work sessions tracked for the current day
- Browser notifications when permission is granted

## Stack and run

React, TypeScript, and Vite. Run `npm install`, then `npm run dev`. Use `npm run build` to create a production bundle.

## Assumptions and limitations

Session counts are stored locally and reset when the local calendar date changes. Notifications depend on browser permission and support. Closing the tab pauses the timer; no backend or account is used.
