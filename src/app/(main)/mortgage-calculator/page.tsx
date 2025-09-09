/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import Link from "next/link";
import { ArrowRight, DollarSign, Home } from "lucide-react";
import Steps from "./_components/steps";
import FaqAccordion from "./_components/faq";
import TestimonialSlider from "./_components/testimonialSlider";
import ExpertOpinions from "./_components/ExpertOpinions";
import MortgageRateTrends from "./_components/chart";
import ResourcesGrid from "./_components/ResourceGrid";

export default function MortgageCalculatorPage() {
  const [homePrice, setHomePrice] = useState(400000);
  const [downPayment, setDownPayment] = useState(80000);
  const [loanTerm, setLoanTerm] = useState(30);
  const [interestRate, setInterestRate] = useState(6.875);
  const [propertyTax, setPropertyTax] = useState(4800);
  const [homeInsurance, setHomeInsurance] = useState(1200);
  const [hoaFees, setHoaFees] = useState(0);

  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [principalAndInterest, setPrincipalAndInterest] = useState(0);
  const [monthlyTax, setMonthlyTax] = useState(0);
  const [monthlyInsurance, setMonthlyInsurance] = useState(0);
  const [monthlyHoa, setMonthlyHoa] = useState(0);

  const downPaymentPercentage = (downPayment / homePrice) * 100;

  useEffect(() => {
    const loanAmount = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    let pi = 0;
    if (monthlyRate > 0) {
      pi =
        (loanAmount *
          (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    } else {
      pi = loanAmount / numberOfPayments;
    }

    const monthlyTaxAmount = propertyTax / 12;
    const monthlyInsuranceAmount = homeInsurance / 12;
    const monthlyHoaAmount = hoaFees / 12;

    setPrincipalAndInterest(pi);
    setMonthlyTax(monthlyTaxAmount);
    setMonthlyInsurance(monthlyInsuranceAmount);
    setMonthlyHoa(monthlyHoaAmount);
    setMonthlyPayment(
      pi + monthlyTaxAmount + monthlyInsuranceAmount + monthlyHoaAmount
    );
  }, [
    homePrice,
    downPayment,
    loanTerm,
    interestRate,
    propertyTax,
    homeInsurance,
    hoaFees,
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatCurrencyDetailed = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-200/20 mt-20">
      {/* Hero Section */}
      <section className="bg-gray-200/20 py-16 px-4">
        <div className="px-4 max-w-7xl">
          <h1 className="text-4xl md:text-5xl px-22 font-bold text-foreground text-balance">
            Estimate your monthly
          </h1>
          <h1 className="text-4xl md:text-5xl px-22 font-bold text-foreground text-balance">
            mortgage payments
          </h1>
        </div>
      </section>
      {/* Calculator Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Input Controls */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Home className="h-5 w-5 text-primary" />
                    Loan Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label
                      htmlFor="homePrice"
                      className="text-base font-medium"
                    >
                      Home Price
                    </Label>
                    <Input
                      id="homePrice"
                      type="number"
                      value={homePrice}
                      onChange={(e: any) =>
                        setHomePrice(Number(e.target.value))
                      }
                      className="text-lg mt-2"
                    />
                    <Slider
                      value={[homePrice]}
                      onValueChange={(value: any) => setHomePrice(value[0])}
                      max={2000000}
                      min={100000}
                      step={10000}
                      className="mt-4"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="downPayment"
                      className="text-base font-medium"
                    >
                      Down Payment ({downPaymentPercentage.toFixed(1)}%)
                    </Label>
                    <Input
                      id="downPayment"
                      type="number"
                      value={downPayment}
                      onChange={(e: any) =>
                        setDownPayment(Number(e.target.value))
                      }
                      className="text-lg mt-2"
                    />
                    <Slider
                      value={[downPayment]}
                      onValueChange={(value: any) => setDownPayment(value[0])}
                      max={homePrice * 0.5}
                      min={homePrice * 0.03}
                      step={1000}
                      className="mt-4"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="loanTerm"
                        className="text-base font-medium"
                      >
                        Loan Term (years)
                      </Label>
                      <Input
                        id="loanTerm"
                        type="number"
                        value={loanTerm}
                        onChange={(e: any) =>
                          setLoanTerm(Number(e.target.value))
                        }
                        className="text-lg mt-2"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="interestRate"
                        className="text-base font-medium"
                      >
                        Interest Rate (%)
                      </Label>
                      <Input
                        id="interestRate"
                        type="number"
                        step="0.001"
                        value={interestRate}
                        onChange={(e: any) =>
                          setInterestRate(Number(e.target.value))
                        }
                        className="text-lg mt-2"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    Additional Costs
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label
                      htmlFor="propertyTax"
                      className="text-base font-medium"
                    >
                      Property Tax (annual)
                    </Label>
                    <Input
                      id="propertyTax"
                      type="number"
                      value={propertyTax}
                      onChange={(e: any) =>
                        setPropertyTax(Number(e.target.value))
                      }
                      className="text-lg mt-2"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="homeInsurance"
                      className="text-base font-medium"
                    >
                      Home Insurance (annual)
                    </Label>
                    <Input
                      id="homeInsurance"
                      type="number"
                      value={homeInsurance}
                      onChange={(e: any) =>
                        setHomeInsurance(Number(e.target.value))
                      }
                      className="text-lg mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="hoaFees" className="text-base font-medium">
                      HOA Fees (annual)
                    </Label>
                    <Input
                      id="hoaFees"
                      type="number"
                      value={hoaFees}
                      onChange={(e: any) => setHoaFees(Number(e.target.value))}
                      className="text-lg mt-2"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Results */}
            <div className="space-y-8">
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-center text-2xl">
                    Monthly Payment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-primary mb-4">
                      {formatCurrency(monthlyPayment)}
                    </div>
                    <p className="text-muted-foreground">
                      Total monthly payment
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payment Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="font-medium">Principal & Interest</span>
                    <span className="font-semibold">
                      {formatCurrencyDetailed(principalAndInterest)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="font-medium">Property Tax</span>
                    <span className="font-semibold">
                      {formatCurrencyDetailed(monthlyTax)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span className="font-medium">Home Insurance</span>
                    <span className="font-semibold">
                      {formatCurrencyDetailed(monthlyInsurance)}
                    </span>
                  </div>
                  {monthlyHoa > 0 && (
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span className="font-medium">HOA Fees</span>
                      <span className="font-semibold">
                        {formatCurrencyDetailed(monthlyHoa)}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Loan Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Home Price</span>
                    <span className="font-semibold">
                      {formatCurrency(homePrice)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Down Payment</span>
                    <span className="font-semibold">
                      {formatCurrency(downPayment)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Loan Amount</span>
                    <span className="font-semibold">
                      {formatCurrency(homePrice - downPayment)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium">Interest Rate</span>
                    <span className="font-semibold">{interestRate}%</span>
                  </div>
                </CardContent>
              </Card>

              <Button
                asChild
                className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
              >
                <Link href="/start">
                  Get pre-approved with this payment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <Steps />
      <FaqAccordion />
      <TestimonialSlider />
      <ExpertOpinions/>
      <MortgageRateTrends/>
      <ResourcesGrid/>
      
      {/* CTA Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Ready to make it official?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Get pre-approved in minutes and lock in your rate with Better.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link href="/start">
                Start my approval
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 bg-transparent"
            >
              <Link href="/">Learn more about Better</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
