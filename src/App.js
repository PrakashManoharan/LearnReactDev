// First

// function Recipe({ drinkers }) {
//   return (
//     <ol>
//       <li>Boil {drinkers} cups of water.</li>
//       <li>Add {drinkers} spoons of tea and {0.5 * drinkers} spoons of spice.</li>
//       <li>Add {0.5 * drinkers} cups of milk to boil and sugar to taste.</li>
//     </ol>
//   );
// }

// export default function App() {
//   return (
//     <section>
//       <h1>Spiced Chai Recipe</h1>
//       <h2>For two</h2>
//       <Recipe drinkers={2} />
//       <h2>For a gathering</h2>
//       <Recipe drinkers={4} />
//     </section>
//   );
// }

// Second

// function Cup({ guest }) {
//   return <h2>Tea cup for guest #{guest}</h2>;
// }

// export default function TeaSet() {
//   return (
//     <>
//       <Cup guest={1} />
//       <Cup guest={2} />
//       <Cup guest={3} />
//     </>
//   );
// }

// Third

// function Cup({ guest }) {
//   return <h2>Tea cup for guest #{guest}</h2>;
// }

// export default function TeaGathering() {
//   const cups = [];
//   for (let i = 1; i <= 12; i++) {
//     cups.push(<Cup key={i} guest={i} />);
//   }
//   return cups;
// }

// Where you can cause side effects 
// While functional programming relies heavily on purity, at some point, somewhere, something has to change. 
// That’s kind of the point of programming! These changes—updating the screen, starting an animation, changing the data—are called side effects. 
// They’re things that happen “on the side”, not during rendering.

// In React, side effects usually belong inside event handlers. 
// Event handlers are functions that React runs when you perform some action—for example, when you click a button. 
// Even though event handlers are defined inside your component, they don’t run during rendering! So event handlers don’t need to be pure.

// If you’ve exhausted all other options and can’t find the right event handler for your side effect, 
// you can still attach it to your returned JSX with a useEffect call in your component. 
// This tells React to execute it later, after rendering, when side effects are allowed. However, this approach should be your last resort.

// When possible, try to express your logic with rendering alone. You’ll be surprised how far this can take you!

// Recap
// A component must be pure, meaning:
// It minds its own business. It should not change any objects or variables that existed before rendering.
// Same inputs, same output. Given the same inputs, a component should always return the same JSX.
// Rendering can happen at any time, so components should not depend on each others’ rendering sequence.
// You should not mutate any of the inputs that your components use for rendering. 
// That includes props, state, and context. To update the screen, “set” state instead of mutating preexisting objects.
// Strive to express your component’s logic in the JSX you return. 
// When you need to “change things”, you’ll usually want to do it in an event handler. As a last resort, you can useEffect.
// Writing pure functions takes a bit of practice, but it unlocks the power of React’s paradigm.

// Challenges
// 1. Fix a broken clock component
// import { useState, useEffect } from 'react';
// import Clock from './Clock.js';

// function useTime() {
//   const [time, setTime] = useState(() => new Date());
//   useEffect(() => {
//     const id = setInterval(() => {
//       setTime(new Date());
//     }, 1000);
//     return () => clearInterval(id);
//   }, []);
//   return time;
// }

// export default function App() {
//   const time = useTime();
//   return (
//     <Clock time={time} />
//   );
// }

// 2. Fix a broken profile component
// import Profile from './Profile.js';

// export default function App() {
//   return (
//     <>
//       <Profile person={{
//         imageId: 'lrWQx8l',
//         name: 'Subrahmanyan Chandrasekhar',
//       }} />
//       <Profile person={{
//         imageId: 'MK3eW3A',
//         name: 'Creola Katherine Johnson',
//       }} />
//     </>
//   )
// }

// 3. Fix a broken story tray

import { useState, useEffect } from 'react';
import StoryTray from './StoryTray.js';

const initialStories = [
  {id: 0, label: "Ankit's Story" },
  {id: 1, label: "Taylor's Story" },
  {id: 2, label: "Amir's Story" },
  {id: 3, label: "Skyla's Story" },
  {id: 4, label: "Aari's Story" },
  {id: 5, label: "Tom's Story" },
  {id: 6, label: "John's Story" },
  {id: 7, label: "Kyle's Story" },
];

export default function App() {
  const [stories, setStories] = useState([...initialStories])
  const time = useTime();

  // HACK: Prevent the memory from growing forever while you read docs.
  // We're breaking our own rules here.
  if (stories.length > 100) {
    stories.length = 100;
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        textAlign: 'center',
      }}
    >
      <h2>It is {time.toLocaleTimeString()} now.</h2>
      <StoryTray stories={stories} />
    </div>
  );
}

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}
