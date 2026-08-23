// Simple fix to avoid mutating the original array of stories. 
// The simplest fix is to not touch the array at all, and render “Create Story” separately:

// export default function StoryTray({ stories }) {
//   return (
//     <ul>
//       {stories.map(story => (
//         <li key={story.id}>
//           {story.label}
//         </li>
//       ))}
//       <li>Create Story</li>
//     </ul>
//   );
// }
// Alternatively, you could create a new array (by copying the existing one) before you push an item into it:

export default function StoryTray({ stories }) {
  // Copy the array!
  const storiesToDisplay = [...stories];
  // Does not affect the original array:
  storiesToDisplay.push({
    id: 'create',
    label: 'Create Story'
  });

  return (
    <ul>
      {storiesToDisplay.map(story => (
        <li key={story.id}>
          {story.label}
        </li>
      ))}
    </ul>
  );
}
