import mongoose from 'mongoose';

const potholeReportSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, required: true, trim: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    imageData: { type: String, required: true }, // base64 data URL
  },
  { timestamps: true }
);

const PotholeReport = mongoose.model('PotholeReport', potholeReportSchema);
export default PotholeReport;
