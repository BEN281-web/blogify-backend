import Post from "../models/post.model.js";

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (post.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Forbidden: Not owner" });
  }

  await post.deleteOne();

  res.status(200).json({ message: "Post deleted successfully" });
};
