import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Calculator, DollarSign, Percent, Calendar } from "lucide-react";

export function MortgageCalculator() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  // Calculate monthly payment
  const calculateMonthlyPayment = () => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      return principal / numberOfPayments;
    }

    const monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    return monthlyPayment;
  };

  const monthlyPayment = calculateMonthlyPayment();
  const totalPayment = monthlyPayment * loanTerm * 12;
  const totalInterest = totalPayment - loanAmount;

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
            <Calculator className="h-8 w-8 text-accent" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            Mortgage Calculator
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estimate your monthly mortgage payments
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Calculator Inputs */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-serif text-2xl">
                  Loan Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Loan Amount */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base font-medium flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-accent" />
                      Loan Amount
                    </Label>
                    <span className="text-2xl font-bold text-primary">
                      ${loanAmount.toLocaleString()}
                    </span>
                  </div>
                  <Slider
                    value={[loanAmount]}
                    onValueChange={(value) => setLoanAmount(value[0])}
                    min={100000}
                    max={10000000}
                    step={50000}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>$100K</span>
                    <span>$10M</span>
                  </div>
                </div>

                {/* Interest Rate */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base font-medium flex items-center gap-2">
                      <Percent className="h-4 w-4 text-accent" />
                      Interest Rate
                    </Label>
                    <span className="text-2xl font-bold text-primary">
                      {interestRate.toFixed(2)}%
                    </span>
                  </div>
                  <Slider
                    value={[interestRate]}
                    onValueChange={(value) => setInterestRate(value[0])}
                    min={2}
                    max={12}
                    step={0.1}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>2%</span>
                    <span>12%</span>
                  </div>
                </div>

                {/* Loan Term */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-accent" />
                      Loan Term
                    </Label>
                    <span className="text-2xl font-bold text-primary">
                      {loanTerm} years
                    </span>
                  </div>
                  <Slider
                    value={[loanTerm]}
                    onValueChange={(value) => setLoanTerm(value[0])}
                    min={5}
                    max={30}
                    step={5}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>5 years</span>
                    <span>30 years</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            <Card className="shadow-lg bg-gradient-to-br from-primary to-primary/90 text-white">
              <CardHeader>
                <CardTitle className="font-serif text-2xl">
                  Payment Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm opacity-90">Monthly Payment</p>
                  <p className="text-5xl font-bold font-serif">
                    ${monthlyPayment.toLocaleString("en-US", {
                      maximumFractionDigits: 0,
                    })}
                  </p>
                  <p className="text-sm opacity-75">per month</p>
                </div>

                <div className="h-px bg-white/20" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-white/10">
                    <span className="text-sm font-medium">Total Payment</span>
                    <span className="text-xl font-bold">
                      ${totalPayment.toLocaleString("en-US", {
                        maximumFractionDigits: 0,
                      })}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-white/10">
                    <span className="text-sm font-medium">Total Interest</span>
                    <span className="text-xl font-bold text-accent">
                      ${totalInterest.toLocaleString("en-US", {
                        maximumFractionDigits: 0,
                      })}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-white/10">
                    <span className="text-sm font-medium">Principal</span>
                    <span className="text-xl font-bold">
                      ${loanAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Principal</span>
                      <span>
                        {((loanAmount / totalPayment) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white rounded-full"
                        style={{
                          width: `${(loanAmount / totalPayment) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 p-6 bg-muted/30 rounded-lg">
            <p className="text-sm text-muted-foreground text-center">
              * This calculator provides estimates only. Actual mortgage payments
              may vary based on additional fees, insurance, property taxes, and
              other factors. Consult with a financial advisor for accurate
              calculations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}