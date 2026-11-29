import myMongo from "mongoose";

const serviceSchema = myMongo.Schema({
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
});

const schema  = myMongo.Schema(
  {
    businessName: {
      type: String,
      required: true,
    },
    businessOwner: {
      type: myMongo.Schema.Types.ObjectId,
      ref: "BusinessOwner",
      required: true,
      unique: true,
    },
    location: {
      city: {
        type: String,
        required: true,
      },
      address: {
        type: String,
        required: true,
      },
    },
    timing: {
      start: {
        type: String,
        required: true,
      },
      end: {
        type: String,
        required: true,
      },
    },
    category: {
      type: String,
      required: true,
      enum: [
        "salon",
        "spa",
        "carwash",
        "clinic",
        "dental_clinic",
        "barber_shop",
        "beauty_parlor",
        "physiotherapy",
        "pet_grooming",
        "car_service",
        "bike_service",
      ],
    },
    services: {
      type: [serviceSchema],
      default: [],
    },
    status: {
      type: String,
      required: true,
      enum: ["pending", "approved", "rejected", "suspended"],
    },
  },
  {
    timestamps: true,
  }
);


const model  = myMongo.model("Business",schema )

export default model

