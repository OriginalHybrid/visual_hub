def count_nodes(root):
    def height(node):
        h = -1
        while node:
            h += 1
            node = node.left
        return h
    result, h = 0, height(root)
    while root:
        if height(root.right) == h - 1:
            result += 2 ** h
            root = root.right
        else:
            result += 2 ** (h - 1)
            root = root.left
        h -= 1
    return result

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(vals):
    if not vals:
        return None
    nodes = [TreeNode(v) if v is not None else None for v in vals]
    for i, node in enumerate(nodes):
        if node is None:
            continue
        li, ri = 2 * i + 1, 2 * i + 2
        if li < len(nodes):
            node.left = nodes[li]
        if ri < len(nodes):
            node.right = nodes[ri]
    return nodes[0]

print(count_nodes(build([1, 2, 3, 4, 5, 6])))
print(count_nodes(build([])))
print(count_nodes(build([1])))
print(count_nodes(build([1, 2, 3, 4, 5, 6, 7])))
print(count_nodes(build([1, 2, 3, 4, 5])))
