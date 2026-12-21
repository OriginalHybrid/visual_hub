def count_nodes(root):
    h, node = 0, root
    while node and node.left:
        node = node.left
        h += 1
    def exists(index):
        node = root
        for bit in range(h - 1, -1, -1):
            if (index >> bit) & 1:
                node = node.right
            else:
                node = node.left
        return node is not None
    lo, hi = 0, 2 ** h - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if exists(mid):
            lo = mid + 1
        else:
            hi = mid - 1
    return (2 ** h - 1) + (hi + 1)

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
