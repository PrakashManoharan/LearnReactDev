// Base: Splitting the list into two sections: chemists and everyone else

// import { people } from './data.js';
// import { getImageUrl } from './utils.js';

// export default function List() {
//   const listItems = people.map(person =>
//     <li key={person.id}>
//       <img
//         src={getImageUrl(person)}
//         alt={person.name}
//       />
//       <p>
//         <b>{person.name}:</b>
//         {' ' + person.profession + ' '}
//         known for {person.accomplishment}
//       </p>
//     </li>
//   );
//   return (
//     <article>
//       <h1>Scientists</h1>
//       <ul>{listItems}</ul>
//     </article>
//   );
// }

// Solution: Splitting the list into two sections: chemists and everyone else
// import { people } from './data.js';
// import { getImageUrl } from './utils.js';

// export default function List() {
//  const chemists = people.filter(person =>
//     person.profession === 'chemist'
//   );

//   const everyoneElse = people.filter(person => person.profession !== "chemist")
//   return(
//     <article>
//     <h1>Scientists</h1>
//     <h2>Chemists</h2>
//     <ul>
//         {chemists.map(person =>
//           <li key={person.id}>
//             <img
//               src={getImageUrl(person)}
//               alt={person.name}
//             />
//             <p>
//               <b>{person.name}:</b>
//               {' ' + person.profession + ' '}
//               known for {person.accomplishment}
//             </p>
//           </li>
//         )}
//       </ul>
//     <h2>Everyone else</h2>
//     <ul>
//     {everyoneElse.map(person =>
//           <li key={person.id}>
//             <img
//               src={getImageUrl(person)}
//               alt={person.name}
//             />
//             <p>
//               <b>{person.name}:</b>
//               {' ' + person.profession + ' '}
//               known for {person.accomplishment}
//             </p>
//           </li>
//         )}
//     </ul>
//     </article>
//   )   
// }

// 2. Nested lists in one component

// import { recipes } from "./data.js";

// export default function RecipeList() {
//   return (
//     <div>
//       <h1>Recipes</h1>
//       {recipes.map((recipe) => (
//         <div key={recipe.id}>
//           <h2>{recipe.name}</h2>
//           <ul>
//             {recipe.ingredients.map((ingredient) => (
//               <li key={ingredient}>{ingredient}</li>
//             ))}
//           </ul>
//         </div>
//       ))}
//     </div>
//   );
// }

// 3. Extracting a list item component
// This RecipeList component contains two nested map calls. To simplify it, 
// extract a Recipe component from it which will accept id, name, and ingredients props. 
// Where do you place the outer key and why?

// import { recipes } from './data.js';

// function Recipe({ id, name, ingredients }) {
//   return (
//     <div>
//       <h2>{name}</h2>
//       <ul>
//         {ingredients.map(ingredient =>
//           <li key={ingredient}>
//             {ingredient}
//           </li>
//         )}
//       </ul>
//     </div>
//   );
// }

// export default function RecipeList() {
//   return (
//     <div>
//       <h1>Recipes</h1>
//      {recipes.map(recipe =>
//         <Recipe {...recipe} key={recipe.id} />
//       )}
//     </div>
//   );
// }



// 4. List with a separator component

// This example renders a famous haiku by Tachibana Hokushi, with each line wrapped in a <p> tag. Your job is to insert an <hr /> separator between each paragraph. Your resulting structure should look like this:
import {Fragment} from 'react';

const poem = {
  lines: [
    'I write, erase, rewrite',
    'Erase again, and then',
    'A poppy blooms.'
  ]
};

export default function Poem() {
  return (
    <article>
      {poem.lines.map((line, i) =>
      <Fragment key={i}>
        {i > 0 && <hr/>}
        <p>
          {line}
        </p>
      </Fragment>
      )}
    </article>
  );
}
