// XuDMfelwdrS33qc1
// vutuanhauhaui_db_user
import mongoose from "mongoose"

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_URL)
    console.log("Kết nối database thành công!")
  } catch (error) {
    console.error("Lỗi kết nối database: ", error)
    process.exit(1) // thoát kết nối database khi có lỗi
  }
}