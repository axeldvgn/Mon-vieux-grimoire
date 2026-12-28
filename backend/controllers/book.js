const Book = require('../models/Book');

exports.getAll = (req, res, next) => {
  Book.find()
    .then((books) => res.status(200).json(books))
    .catch((error) => res.status(400).json({ error }));
};

exports.getOne = (req, res, next) => {
  Book.findOne({ _id: req.params.id })
    .then((book) => {
      // findOne ne fait pas d'erreur si rien n'est trouvé : il renvoie null
      if (!book) {
        return res.status(404).json({ message: 'Livre introuvable' });
      }
      res.status(200).json(book);
    })
    .catch((error) => res.status(400).json({ error }));
};

exports.create = (req, res, next) => {
  const book = new Book({
    ...req.body,
  });
  book.save()
    .then(() => res.status(201).json({ message: 'Livre enregistré !' }))
    .catch((error) => res.status(400).json({ error }));
};

exports.update = (req, res, next) => {
  Book.updateOne({ _id: req.params.id }, { ...req.body, _id: req.params.id })
    .then(() => res.status(200).json({ message: 'Livre modifié !' }))
    .catch((error) => res.status(400).json({ error }));
};

exports.delete = (req, res, next) => {
  Book.deleteOne({ _id: req.params.id })
    .then(() => res.status(200).json({ message: 'Livre supprimé !' }))
    .catch((error) => res.status(400).json({ error }));
};