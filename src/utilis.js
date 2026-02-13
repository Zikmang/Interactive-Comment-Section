export const updateNode = (tree, targetId, updateFn) => {
  return tree.map((node) => {
    if (node.id === targetId) {
      return updateFn(node);
    }
    if (node.replies && node.replies.length > 0) {
      return {
        ...node,
        replies: updateNode(node.replies, targetId, updateFn),
      };
    }
    return node;
  });
};

export const deleteNode = (tree, targetId) => {
  return tree
    .filter((node) => node.id !== targetId)
    .map((node) => {
      if (node.replies && node.replies.length > 0) {
        return { ...node, replies: deleteNode(node.replies, targetId) };
      }
      return node;
    });
};