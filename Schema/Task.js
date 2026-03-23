const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  deadline: Date,
  completed: { type: Boolean, default: false },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);