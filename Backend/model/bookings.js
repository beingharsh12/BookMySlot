import myMongo from "mongoose";

const serviceSchema = myMongo.Schema(
  {
    serviceId: {
      type: myMongo.Schema.Types.ObjectId,
      required: true,
    },
    serviceName: {
      type: String,
      required: true,
    },
    duration: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  {
    _id: false,
  },
);

const schema = myMongo.Schema({
  businessId: {
    type: myMongo.Schema.Types.ObjectId,
    ref: "Business",
    required: true,
  },
  userId: {
    type: myMongo.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  bookedServices: {
    type: [serviceSchema],
    required: true,
  },
});


const model  = myMongo.model("Booking", schema  );

export default model