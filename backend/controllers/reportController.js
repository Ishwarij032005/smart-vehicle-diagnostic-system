const Report = require('../models/report');

// simple server-side heuristic to generate a prediction if frontend didn't
function heuristicPredict(sensors) {
  // simple rules
  const avgTemp = sensors.reduce((s, it) => s + (it.temp||0), 0) / (sensors.length||1);
  const avgRPM = sensors.reduce((s, it) => s + (it.rpm||0), 0) / (sensors.length||1);
  const avgVoltage = sensors.reduce((s, it) => s + (it.voltage||0), 0) / (sensors.length||1);

  if (avgTemp > 110) return 'Overheating';
  if (avgVoltage < 11) return 'Low Battery / Alternator Issue';
  if (avgRPM > 6000) return 'Possible Engine Misfire / Over-rev';
  return 'Normal';
}

exports.createReport = async (req, res) => {
  try {
    const { sensors, prediction } = req.body;
    const pred = prediction || heuristicPredict(sensors || []);
    const r = new Report({ user: req.user ? req.user._id : null, sensors, prediction: pred });
    await r.save();
    res.status(201).json(r);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listReports = async (req, res) => {
  try {
    const reports = await Report.find().populate('user').sort({ createdAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
