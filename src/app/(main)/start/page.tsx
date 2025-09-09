"use client"

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Home,
  DollarSign,
  CheckCircle,
  Shield,
  Clock,
} from "lucide-react";

const Start = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    loanPurpose: "",
    propertyType: "",
    homePrice: "",
    downPayment: "",
    income: "",
    creditScore: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-gray-900">
                What are you looking to do?
              </h2>
              <p className="text-lg text-gray-600">
                Let&apos;s start with the basics to find the right loan for you.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <button
                onClick={() => handleInputChange("loanPurpose", "purchase")}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  formData.loanPurpose === "purchase"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >
                <Home className="h-8 w-8 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Buy a home
                </h3>
                <p className="text-gray-600">
                  Purchase your dream home with our competitive rates
                </p>
              </button>

              <button
                onClick={() => handleInputChange("loanPurpose", "refinance")}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  formData.loanPurpose === "refinance"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >
                <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Refinance
                </h3>
                <p className="text-gray-600">
                  Lower your monthly payments or get cash out
                </p>
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">
                Property type
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Single family", "Townhome", "Condo", "Multi-family"].map(
                  (type) => (
                    <button
                      key={type}
                      onClick={() => handleInputChange("propertyType", type)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.propertyType === type
                          ? "border-green-600 bg-green-50 text-green-600"
                          : "border-gray-200 hover:border-green-300 text-gray-700"
                      }`}
                    >
                      {type}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-gray-900">
                Tell us about your finances
              </h2>
              <p className="text-lg text-gray-600">
                This helps us determine how much you can borrow.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Home price
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    value={formData.homePrice}
                    onChange={(e) =>
                      handleInputChange("homePrice", e.target.value)
                    }
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                    placeholder="500,000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Down payment
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    value={formData.downPayment}
                    onChange={(e) =>
                      handleInputChange("downPayment", e.target.value)
                    }
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                    placeholder="100,000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Annual income
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500">$</span>
                  <input
                    type="number"
                    value={formData.income}
                    onChange={(e) =>
                      handleInputChange("income", e.target.value)
                    }
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                    placeholder="100,000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Credit score range
                </label>
                <select
                  value={formData.creditScore}
                  onChange={(e) =>
                    handleInputChange("creditScore", e.target.value)
                  }
                  className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                >
                  <option value="">Select range</option>
                  <option value="excellent">740+ (Excellent)</option>
                  <option value="good">680-739 (Good)</option>
                  <option value="fair">620-679 (Fair)</option>
                  <option value="poor">Below 620 (Needs work)</option>
                </select>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Your estimated monthly payment
              </h3>
              <div className="text-3xl font-bold text-green-600 mb-2">
                $
                {formData.homePrice && formData.downPayment
                  ? Math.round(
                      (Number(formData.homePrice) -
                        Number(formData.downPayment)) *
                        0.004
                    ).toLocaleString()
                  : "2,400"}
              </div>
              <div className="text-sm text-gray-600">
                Principal & Interest • Rate: 6.75% APR
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-gray-900">
                Contact information
              </h2>
              <p className="text-lg text-gray-600">
                We&apos;ll use this to send you your pre-approval letter.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  First name
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  placeholder="John"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Last name
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                  className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  placeholder="Doe"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Phone number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl">
              <div className="flex items-start space-x-3">
                <Shield className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Your information is secure
                  </h4>
                  <p className="text-sm text-gray-600">
                    We use bank-level security to protect your personal
                    information and never sell your data to third parties.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                Congratulations!
              </h2>
              <p className="text-lg text-gray-600">
                You&apos;ve been pre-approved for a mortgage up to{" "}
                <span className="font-semibold text-green-600">
                  $
                  {formData.homePrice
                    ? Number(formData.homePrice).toLocaleString()
                    : "500,000"}
                </span>
              </p>
            </div>

            <div className="bg-green-50 p-8 rounded-2xl max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Next steps:
              </h3>
              <div className="space-y-4 text-left">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Check your email
                    </h4>
                    <p className="text-gray-600">
                      We&apos;ve sent your pre-approval letter to{" "}
                      {formData.email || "your email"}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Start shopping
                    </h4>
                    <p className="text-gray-600">
                      Use your pre-approval letter to make competitive offers on
                      homes
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Complete your application
                    </h4>
                    <p className="text-gray-600">
                      Once you find a home, we&apos;ll help you complete the
                      full mortgage application
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                Download pre-approval letter
              </button>
              <button className="border border-green-600 text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                Browse homes
              </button>
            </div>

            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600 pt-4">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-green-600" />
                <span>3-minute approval</span>
              </div>
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2 text-green-600" />
                <span>No impact on credit score</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 mt-22">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-gray-500">Step {currentStep} of 4</div>
            <div className="text-sm text-gray-500">
              {Math.round((currentStep / 4) * 100)}% Complete
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
          {renderStep()}
        </div>

        {/* Navigation */}
        {currentStep < 4 && (
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={prevStep}
              className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-colors ${
                currentStep > 1
                  ? "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                  : "text-gray-400 cursor-not-allowed"
              }`}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back
            </button>

            <button
              onClick={nextStep}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center"
            >
              {currentStep === 3 ? "Get pre-approved" : "Continue"}
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Start;
