import React from "react";
import EnquiryForm from "../components/EnquiryForm";

const Enquiries = () => {

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-5">
                Seller Enquiries
            </h1>

            <div className="bg-white shadow-md rounded-lg p-5">

                <p className="text-gray-600 mb-4">
                    Send an enquiry to the furniture seller.
                </p>

                <EnquiryForm />

            </div>

        </div>
    );

};

export default Enquiries;