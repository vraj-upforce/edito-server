import Design from "../models/design.js";

export const getUserDesign = async (req, res, next) => {
  try {
    const { userId } = req.user;
    const Designs = await Design.find({ userId }).sort({ updatedAt: -1 });
    return res.status(200).json({ success: true, data: Designs });
  } catch (error) {
    console.log("error fetching designs", error);
    res.status(404).json({
      success: false,
      message: error.message || "error fetching designs",
    });
  }
};
export const getUserDesignById = async (req, res, next) => {
  try {
    
    const { userId } = req.user;
    
    const {id } = req.params;
   
    const design = await Design.findOne({ _id: id, userId: userId });
    
    if (!design) {
      return res.status(404).json({
        success: false,
        message: "design not found! or you don't have permission to view it",
      });
    }
    return res.status(200).json({ success: true, data: design });
  } catch (error) {
    console.log("error fetching designs by id", error);
    res.status(404).json({
      success: false,
      message: error.message || "error fetching design with id",
    });
  }
};

export const saveDesign = async (req, res, next) => {
  try {
    const { userId } = req.user;
    const { designId, name, canvasData, width, height, category } = req.body;
 
    if (!designId) {
      //create new design in database
      const newDesign = await Design.create({
        userId,
        name: name || "untitled design",
        canvasData,
        width: parseInt(width),
        height: parseInt(height),
        category,
      });
      return res.status(200).json({ success: true, data: newDesign });
    }
    const design = await Design.findOne({ _id: designId, userId: userId });
    // console.log('design',design);
    if (!design) {
      return res.status(404).json({
        success: false,
        message: "design not found! or you don't have permission to view it",
      });
    }
    if (name) design.name = name;
    if (canvasData) design.canvasData = canvasData;
    if (width) design.width = parseInt(width);
    if (height) design.height = parseInt(height);
    if (category) design.category = category;
    const updatedDesign = await design.save();
    
    return res.status(200).json({
      success: true,
      data: updatedDesign,
    });
  } catch (error) {
    console.log("error saving design", error);
    res.status(404).json({
      success: false,
      message: error.message || "error saving design ",
    });
  }
};

export const deleteDesign = async (req, res, next) => {
  console.log('delete req received')
  try {
    const { userId } = req.user;
    const { id} = req.params;
    const design = await Design.findOne({ _id: id, userId: userId });
    
    if (!design) {
      return res.status(404).json({
        success: false,
        message: "design not found! or you don't have permission to view it",
      });
    }
    await Design.findOneAndDelete({ _id: id, userId: userId });
    return res.status(200).json({ success: true, message:'Design deleted successfully' });
  } catch (error) {
    console.log("error deleting design", error);
   return res.status(404).json({
      success: false,
      message: error.message || "error deleting design ",
    });
  }
};
