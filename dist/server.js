import app from "./app.js";
import mongoose from 'mongoose';
const PORT = process.env.PORT || 3000;
try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log('✅ Connected to MongoDB');
}
catch (error) {
    console.error('❌ Error starting server:', error);
    process.exit(1);
}
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
//# sourceMappingURL=server.js.map