# Interactive Comments Section 


##  About
This project is a fully functional comment section that mimics a real-world social discussion platform. Unlike simple CRUD apps, this project handles **nested data structures (Trees)**.

It supports infinite reply nesting, score management, and persistent state, all while maintaining a clean, responsive UI. The core challenge was managing state updates for deeply nested components without mutating the original data structure.

##  Screenshot
<p align="center">
  <img src="./design/desktop-design.jpg" alt="Interactive Comments Screenshot" width="700">
</p>

## Key Features

### 🛠 Functional
* **Infinite Nesting:** Supports comments within comments to any depth using recursive component rendering.
* **Full CRUD:** Create, Read, Update, and Delete comments and replies.
* **Score System:** interactive upvote/downvote logic with state persistence.
* **Data Persistence:** Uses `localStorage` to save the conversation state between page reloads.
* **Safety Modals:** Destructive actions (deleting) are protected by a confirmation modal.

###  UI/UX
* **Optimistic UI:** State updates happen instantly for a snappy user experience.
* **Auto-Reply Handling:** Clicking "Reply" automatically prefixes the username (e.g., `@amyrobson`).
* **Responsive Layout:** Flawless adaptation between mobile (stacked) and desktop (side-by-side) views.

---

## Technical Highlights

### 1. Recursive State Management (The "Hard Part")
The biggest technical challenge was updating a specific comment that might be nested 5 levels deep in the JSON tree. Instead of flattening the data, I implemented a **Recursive Tree Traversal** algorithm.

I created a utility function `updateNode` that acts as a "Search and Rescue" tool. It traverses the tree, finds the target ID, and applies the specific update (edit, upvote, or reply) immutably.

```javascript
// The generic recursive helper used for all CRUD operations
export const updateNode = (tree, targetId, updateFn) => {
  return tree.map((node) => {
    if (node.id === targetId) {
      return updateFn(node); 
    }
    if (node.replies?.length > 0) {
      return {
        ...node,
        replies: updateNode(node.replies, targetId, updateFn), 
      };
    }
    return node;
  });
};