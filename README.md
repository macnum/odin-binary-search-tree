# Binary Search Tree

A JavaScript implementation of a Binary Search Tree (BST) built from scratch, following [The Odin Project](https://www.theodinproject.com/) curriculum.

## Features

- Builds a balanced BST from an array (removes duplicates and sorts automatically)
- Insertion and deletion with all edge cases handled
- Multiple traversal methods (breadth-first and depth-first)
- Balance checking and rebalancing

## Usage

```javascript
const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

tree.insert(50);
tree.deleteItem(8);
console.log(tree.find(23));
console.log(tree.isBalanced());
tree.rebalance();
```

## Methods

| Method                  | Description                                         |
| ----------------------- | --------------------------------------------------- |
| `insert(value)`         | Inserts a value into the tree                       |
| `deleteItem(value)`     | Removes a node from the tree                        |
| `find(value)`           | Returns the node with the given value               |
| `height(value)`         | Returns the height of the node with the given value |
| `depth(value)`          | Returns the depth of the node with the given value  |
| `isBalanced()`          | Returns `true` if the tree is balanced              |
| `rebalance()`           | Re-balances an unbalanced tree                      |
| `levelOrderForEach(cb)` | Breadth-first traversal                             |
| `inOrderForEach(cb)`    | Depth-first: left → root → right (sorted order)     |
| `preOrderForEach(cb)`   | Depth-first: root → left → right                    |
| `postOrderForEach(cb)`  | Depth-first: left → right → root                    |

## Implementation Details

- Duplicate values are removed and the array is sorted before building
- Deletion handles three cases: leaf node, one child, and two children (successor strategy)
- Balance is checked by comparing left and right subtree heights at every node
- Rebalancing uses an in-order traversal to extract sorted values and rebuilds the tree
