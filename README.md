# Frontend Mentor - Typing Speed Test Solution

This is a solution to the [Typing Speed Test challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/typing-speed-test). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- Start a typing test by clicking the Start button or clicking the passage and typing
- Select a difficulty level — Easy, Medium, or Hard
- Switch between Timed (60s) and Passage mode
- See real-time WPM, accuracy, and time stats while typing
- See visual feedback showing correct characters in green and errors in red with underline
- Correct mistakes with backspace, though errors still count against accuracy
- View results showing WPM, accuracy, and characters after completing a test
- See a "Baseline Established!" message on their first test
- See a "High Score Smashed!" celebration with confetti when beating their personal best
- Have their personal best persist across sessions via localStorage
- View the optimal layout depending on their device's screen size
- See hover and focus states for all interactive elements

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: [GitHub Repository](https://github.com/enochoyewole/typing-speed-test)
- Live Site URL: [Typing Speed Test](https://enochoyewole.github.io/typing-speed-test)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first responsive design
- [React](https://reactjs.org/) - JS library
- [Vite](https://vitejs.dev/) - Build tool
- Plain CSS

### What I learned

I had a lot of fun building this one. The trickiest part was getting the typing logic to feel smooth and responsive. I ended up using `useRef` to track what the user has typed instead of relying purely on `useState`, which made a big difference for performance.
```jsx
const handleKeyDown = useCallback((e) => {
  e.preventDefault()
  let current = typedRef.current
  if (e.key === 'Backspace') {
    current = current.slice(0, -1)
  } else if (e.key.length === 1) {
    current = current + e.key
  }
  typedRef.current = current
  setTypedText(current)
}, [])
```

I also used `localStorage` to save the personal best score so it sticks around even after the browser is closed:
```js
localStorage.setItem('typingPersonalBest', finalWpm)
const pb = localStorage.getItem('typingPersonalBest')
```

Getting the timer to stay in sync with the live WPM and accuracy updates took some trial and error too. Overall this project pushed me to think more carefully about how React state and refs work together.

### Continued development

Going forward I want to focus on:

- Improving accessibility and keyboard navigation
- Adding mobile touch support for the typing area
- Animating the stats as they update in real time
- Adding more difficulty levels and longer passage options

## Author

- Frontend Mentor - [@enochoyewole](https://www.frontendmentor.io/profile/enochoyewole)

## Acknowledgments

Thanks to Frontend Mentor for the challenge