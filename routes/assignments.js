let Assignment = require('../model/assignment');

// ===============================
// GET tous les assignments (AVEC PAGINATION)
// ===============================
function getAssignments(req, res) {
  // paramètres dans l’URL : ?page=1&limit=10
  const page  = parseInt(req.query.page)  || 1;
  const limit = parseInt(req.query.limit) || 10;

  const aggregateQuery = Assignment.aggregate();

  Assignment.aggregatePaginate(
    aggregateQuery,
    { page, limit },
    (err, data) => {
      if (err) {
        console.error('Erreur getAssignments (pagination) :', err);
        return res.status(500).send(err);
      }
      // data = { docs, totalDocs, limit, page, totalPages, ... }
      res.send(data);
    }
  );
}

// ===============================
// GET un assignment par son _id
// ===============================
function getAssignment(req, res) {
  const id = req.params.id;   // <-- _id MongoDB passé dans l’URL

  Assignment.findById(id, (err, assignment) => {
    if (err) {
      console.error('Erreur getAssignment :', err);
      return res.status(500).send(err);
    }

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment introuvable' });
    }

    res.json(assignment);
  });
}

// ===============================
// POST : ajout d’un assignment
// ===============================
function postAssignment(req, res) {
  let assignment = new Assignment();
  assignment.id = req.body.id;
  assignment.nom = req.body.nom;
  assignment.dateDeRendu = req.body.dateDeRendu;
  assignment.rendu = req.body.rendu;

  console.log("POST assignment reçu :");
  console.log(assignment);

  assignment.save((err) => {
    if (err) {
      console.error('Erreur postAssignment :', err);
      return res.status(500).send(err);
    }
    res.json({ message: `${assignment.nom} saved!` });
  });
}

// ===============================
// PUT : update d’un assignment (par _id dans le body)
// ===============================
function updateAssignment(req, res) {
  console.log("UPDATE reçu assignment : ");
  console.log(req.body);

  Assignment.findByIdAndUpdate(
    req.body._id,
    req.body,
    { new: true },
    (err, assignment) => {
      if (err) {
        console.error('Erreur updateAssignment :', err);
        return res.status(500).send(err);
      }
      res.json({ message: 'updated' });
    }
  );
}

// ===============================
// DELETE : suppression d’un assignment par _id (URL)
// ===============================
function deleteAssignment(req, res) {
  Assignment.findByIdAndRemove(req.params.id, (err, assignment) => {
    if (err) {
      console.error('Erreur deleteAssignment :', err);
      return res.status(500).send(err);
    }
    res.json({ message: `${assignment.nom} deleted` });
  });
}

// ===============================
// EXPORTS
// ===============================
module.exports = {
  getAssignments,
  getAssignment,
  postAssignment,
  updateAssignment,
  deleteAssignment
};
