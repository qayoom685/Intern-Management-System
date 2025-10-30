const Intern = require("../module/Intern.js");

const createIntern = async (req, res) => {
  try {
    const product = await Intern.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateIntern = async (req, res) => {
  try {
    const { id } = req.params;
    const intern = await Intern.findByIdAndUpdate(id, req.body);
    res.status(200).json(intern);

    if (!intern) {
      return res.status(404).json({ message: "Intern not found" });
    }

    const updatedIntern = await Intern.findById(id);
    res.status(200).json(updatedIntern);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getInterns = async (req, res) => {
  try {
    const Interns = await Intern.find({});
    res.status(200).json(Interns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteIntern = async (req, res) => {
  try {
    const { id } = req.params;
    const intern = await Intern.findByIdAndDelete(id);

    if (!intern) {
      return res.status(404).json({ message: "Intern not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createIntern,
  updateIntern,
  getInterns,
  deleteIntern,
};
