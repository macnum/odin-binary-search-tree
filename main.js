class Node {
	constructor(data, left = null, right = null) {
		this.data = data;
		this.left = left;
		this.right = right;
	}
}

class Tree {
	constructor(arr) {
		this.arr = [...new Set(arr)].sort((a, b) => a - b);
		this.root = this.buildTree(this.arr);
	}

	buildTree(arr) {
		let arrLength = arr.length;
		let mid = Math.floor(arrLength / 2);

		if (arrLength === 0) return null;

		const rootNode = new Node(arr[mid]);

		rootNode.left = this.buildTree(arr.slice(0, mid));
		rootNode.right = this.buildTree(arr.slice(mid + 1));

		return rootNode;
	}
	search(value, rootNode = this.root) {
		if (rootNode === null || rootNode === undefined) return null;
		if (rootNode.data === value) return true;
		if (value < rootNode.data) {
			return this.search(value, rootNode.left);
		}
		if (value > rootNode.data) {
			return this.search(value, rootNode.right);
		}
		return false;
	}
	includes(value, rootNode = this.root) {
		if (this.search(value)) return true;
		return false;
	}
	insert(value, rootNode = this.root) {
		if (rootNode === null) {
			const node = new Node(value);
			return node;
		}

		if (value < rootNode.data) {
			rootNode.left = this.insert(value, rootNode.left);
		}
		if (value > rootNode.data) {
			rootNode.right = this.insert(value, rootNode.right);
		}
		return rootNode;
	}
	#getSuccessor(curr) {
		curr = curr.right;
		while (curr !== null && curr.left !== null) {
			curr = curr.left;
		}
		return curr;
	}
	deleteItem(value, rootNode = this.root) {
		if (rootNode === null) return null;
		if (value === rootNode.data) {
			if (rootNode.left === null && rootNode.right === null) {
				return null;
			} else {
				if (rootNode.left === null) {
					return rootNode.right;
				}
				if (rootNode.right === null) {
					return rootNode.left;
				}
				const successor = this.#getSuccessor(rootNode);
				rootNode.data = successor.data;
				rootNode.right = this.deleteItem(
					successor.data,
					rootNode.right,
				);
			}
			return rootNode;
		} else if (value < rootNode.data) {
			rootNode.left = this.deleteItem(value, rootNode.left);
		} else {
			rootNode.right = this.deleteItem(value, rootNode.right);
		}
		return rootNode;
	}
	levelOrderForEach(callback) {
		if (typeof callback !== 'function') {
			throw new Error('Callback must be a function');
		}

		const queue = [this.root];
		while (queue.length > 0) {
			const poppedNode = queue.shift();

			callback(poppedNode.data);
			if (poppedNode.left) queue.push(poppedNode.left);
			if (poppedNode.right) queue.push(poppedNode.right);
		}
	}
	inOrderForEach(callback) {
		if (typeof callback !== 'function') {
			throw new Error('Callback must be a function');
		}
		this.#inOrder(callback, this.root);
	}
	#inOrder(callback, rootNode) {
		if (rootNode === null) return null;

		this.#inOrder(callback, rootNode.left);
		callback(rootNode.data);
		this.#inOrder(callback, rootNode.right);
	}
	preOrderForEach(callback, rootNode = this.root) {
		if (typeof callback !== 'function') {
			throw new Error('Callback must be a function');
		}
		this.#preOrder(callback, this.root);
	}

	#preOrder(callback, rootNode) {
		if (rootNode === null) return null;
		callback(rootNode.data);
		this.#preOrder(callback, rootNode.left);
		this.#preOrder(callback, rootNode.right);
	}
	postOrderForEach(callback) {
		if (typeof callback !== 'function') {
			throw new Error('Callback must be a function');
		}
		this.#postOrder(callback, this.root);
	}
	#postOrder(callback, rootNode) {
		if (rootNode === null) return null;

		this.#postOrder(callback, rootNode.left);
		this.#postOrder(callback, rootNode.right);
		callback(rootNode.data);
	}
	#find(value, rootNode = this.root) {
		if (rootNode === null || rootNode === undefined) return null;
		if (rootNode.data === value) return rootNode;
		if (value < rootNode.data) {
			return this.#find(value, rootNode.left);
		}
		if (value > rootNode.data) {
			return this.#find(value, rootNode.right);
		}
		return null;
	}
	#height(rootNode = this.root) {
		if (rootNode === null) {
			return -1;
		}

		let leftHeight = this.#height(rootNode.left);
		let rightHeight = this.#height(rootNode.right);

		return Math.max(leftHeight, rightHeight) + 1;
	}

	height(value) {
		const node = this.#find(value);
		if (node) {
			return this.#height(node);
		}
		return undefined;
	}
	depth(value, rootNode = this.root, count = 0) {
		if (rootNode === null || rootNode === undefined) return undefined;
		if (rootNode.data === value) return count;
		if (value < rootNode.data) {
			count++;
			return this.depth(value, rootNode.left, count);
		}
		if (value > rootNode.data) {
			count++;
			return this.depth(value, rootNode.right, count);
		}
	}
	#checkForBalance(node) {
		if (node === null) return true;

		let leftHeight = this.#height(node.left);
		let rightHeight = this.#height(node.right);
		return (
			Math.abs(leftHeight - rightHeight) <= 1 &&
			this.#checkForBalance(node.left) &&
			this.#checkForBalance(node.right)
		);
	}
	isBalanced() {
		return this.#checkForBalance(this.root);
	}
	rebalance() {
		if (!this.isBalanced()) {
			const newArr = [];
			this.inOrderForEach((x) => newArr.push(x));
			this.root = this.buildTree(newArr);
		}
	}
}

const test = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
// console.log(test.root);
// console.log(test.root.left);

function prettyPrint(rootNode, depth = 0) {
	if (rootNode === undefined || rootNode === null) return null;
	const isRight = true;
	prettyPrint(rootNode.right, depth++);
	console.log('   '.repeat(depth), '└──', rootNode.data);
	prettyPrint(rootNode.left, depth++);
}

// prettyPrint(test.root);
// console.log(test.arr);
// console.log('----Test____ insert');
prettyPrint(test.root);
// console.log(test.deleteItem(7));
// prettyPrint(test.root);

// test.levelOrderForEach((node) => console.log(node));
// test.preOrderForEach((x) => console.log(x));
// test.inOrderForEach((x) => console.log(x));
// test.postOrderForEach((x) => console.log(x));
console.log(test.height(8));
console.log(test.height(3));
console.log(test.height(999));
console.log(test.height(1));
console.log('isbalanced');
console.log(test.isBalanced());

console.log('leveloder');
test.levelOrderForEach((node) => console.log(node));

console.log('preoder');
test.preOrderForEach((x) => console.log(x));
console.log('inorder');
test.inOrderForEach((x) => console.log(x));
console.log('postOrder');
test.postOrderForEach((x) => console.log(x));
test.insert(49);
test.insert(449);
test.insert(249);
test.insert(59);
test.insert(109);
test.insert(7569);
test.insert(9569);
test.insert(9549);
test.insert(9570);
test.insert(9570);

console.log('isbalanced');
console.log(test.isBalanced());
console.log(test.rebalance());
console.log(test.isBalanced());

console.log('leveloder');
test.levelOrderForEach((node) => console.log(node));

console.log('preoder');
test.preOrderForEach((x) => console.log(x));
console.log('inorder');
test.inOrderForEach((x) => console.log(x));
console.log('postOrder');
test.postOrderForEach((x) => console.log(x));
