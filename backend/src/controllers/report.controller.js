import Report from '../models/report.model.js';
import { saveFile } from '../services/file.service.js';
import aiService from '../services/ai.service.js';
import validatePath from '../middlewares/validatePath.middleware.js';

// patient -> upload & create report
export async function uploadReport(req, res) {
  try {
    if (!req.file) return res.status(400).json({ ok:false, error: 'No file' });
    const savedPath = await saveFile(req.file);
    validatePath(savedPath);

    const aiResult = await aiService.analyzeXray(savedPath);

    const report = await Report.create({
      patientId: req.user.id,
      filePath: savedPath,
      result: aiResult,
      status: 'pending'
    });

    res.json({ ok:true, report });
  } catch (e) {
    res.status(500).json({ ok:false, error: e.message });
  }
}

// doctor edits or accepts/rejects
export async function editOrAcceptReport(req, res) {
  try {
    const { id } = req.params;
    const { editedResult, action } = req.body;
    const report = await Report.findById(id);
    if (!report) return res.status(404).json({ ok:false, error: 'Report not found' });

    if (editedResult) report.editedResult = editedResult;
    if (action) {
      if (!['accepted','rejected'].includes(action)) return res.status(400).json({ ok:false, error: 'Invalid action' });
      report.status = action;
      report.doctorId = req.user.id;
    }
    await report.save();

    // if accepted: you can notify patient here (email/push) — omitted for brevity
    res.json({ ok:true, report });
  } catch (e) {
    res.status(500).json({ ok:false, error: e.message });
  }
}

// get reports depending on role
export async function getReports(req, res) {
  try {
    const role = req.user.role;
    if (role === 'patient') {
      const list = await Report.find({ patientId: req.user.id, status: 'accepted' }).sort('-createdAt');
      return res.json({ ok:true, reports: list });
    }
    if (role === 'doctor') {
      const assigned = await Report.find({ doctorId: req.user.id }).populate('patientId', 'username').sort('-createdAt');
      const pending = await Report.find({ status: 'pending' }).populate('patientId', 'username').sort('-createdAt');
      return res.json({ ok:true, reports: { assigned, pending } });
    }
    if (role === 'admin') {
      const all = await Report.find().populate('patientId doctorId', 'username role').sort('-createdAt');
      return res.json({ ok:true, reports: all });
    }
    res.status(403).json({ ok:false, error: 'Forbidden' });
  } catch (e) {
    res.status(500).json({ ok:false, error: e.message });
  }
}

export async function getStats(req, res) {
  try {
    if (!['doctor','admin'].includes(req.user.role)) return res.status(403).json({ ok:false, error: 'Forbidden' });

    const total = await Report.countDocuments();
    const pending = await Report.countDocuments({ status: 'pending' });
    const accepted = await Report.countDocuments({ status: 'accepted' });
    const rejected = await Report.countDocuments({ status: 'rejected' });

    res.json({ ok:true, stats: { total, pending, accepted, rejected } });
  } catch (e) {
    res.status(500).json({ ok:false, error: e.message });
  }
}
