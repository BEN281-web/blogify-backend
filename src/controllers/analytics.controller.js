import Post from "../models/post.model.js";

export const getDashboardAnalytics = async (req, res) => {
  try {
    const result = await Post.aggregate([
      { $match: {} },

      {
        $facet: {
          totalStats: [
            {
              $group: {
                _id: null,
                totalPosts: { $sum: 1 },
                avgContentLength: {
                  $avg: { $strLenCP: "$content" },
                },
              },
            },
          ],

          postsByStatus: [
            {
              $group: {
                _id: "$status",
                count: { $sum: 1 },
              },
            },
            { $sort: { count: -1 } },
          ],

         topAuthors: [
  {
    $group: {
      _id: "$authorId",
      postCount: { $sum: 1 }
    }
  },
  { $sort: { postCount: -1 } },
  { $limit: 5 },
  {
    $addFields: {
      authorObjectId: { $toObjectId: "$_id" }
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "authorObjectId",
      foreignField: "_id",
      as: "author"
    }
  },
  { $unwind: "$author" },
  {
    $project: {
      authorName: "$author.name",
      postCount: 1
    }
  }
],

         recentPosts: [
  { $sort: { createdAt: -1 } },
  { $limit: 5 },
  {
    $addFields: {
      authorObjectId: { $toObjectId: "$authorId" }
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "authorObjectId",
      foreignField: "_id",
      as: "author"
    }
  },
  { $unwind: "$author" },
  {
    $project: {
      title: 1,
      status: 1,
      createdAt: 1,
      authorName: "$author.name"
    }
  }
],
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: result[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
