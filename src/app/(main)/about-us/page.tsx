import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Users, Target, Award, TrendingUp } from "lucide-react";
import Timeline from "./_components/timeline";
import StatusQuoSection from "./_components/StatusQuoSection";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen mt-22">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-card to-background py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl text-emerald-700 md:text-6xl font-bold  mb-6 text-balance">
            Our mission 
          </h1>
          <h2 className="text-3xl md:text-5xl text-muted-foreground mb-8 text-pretty">
            We’re making homeownership simpler, faster — and most importantly,
            more accessible for all Americans.
          </h2>
        </div>
      </section>

      <StatusQuoSection/>

      {/* Story Section */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our story
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Better was founded with a simple belief: that getting a mortgage
                should be a clear, transparent process that puts you in control.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We&apos;ve eliminated the traditional mortgage broker and built
                a streamlined, digital-first experience that saves you time and
                money while providing the personal service you deserve.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Today, we&apos;re proud to have helped thousands of families
                achieve their homeownership dreams with better rates, faster
                closings, and a completely transparent process.
              </p>
            </div>
            <div className="bg-card p-8 rounded-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    $100B+
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Loans funded
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    500K+
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Happy customers
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    4.9★
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Customer rating
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">
                    14 days
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Avg. closing time
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What drives us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do, from product development
              to customer service.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-0 bg-background">
              <CardContent className="p-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Customer First
                </h3>
                <p className="text-muted-foreground text-sm">
                  Every decision we make starts with how it benefits our
                  customers.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 bg-background">
              <CardContent className="p-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Transparency
                </h3>
                <p className="text-muted-foreground text-sm">
                  No hidden fees, no surprises. Clear communication at every
                  step.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 bg-background">
              <CardContent className="p-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Excellence
                </h3>
                <p className="text-muted-foreground text-sm">
                  We strive for excellence in everything we do, from technology
                  to service.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 bg-background">
              <CardContent className="p-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Innovation
                </h3>
                <p className="text-muted-foreground text-sm">
                  Continuously improving the mortgage experience through
                  technology.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Leadership team
            </h2>
            <p className="text-lg text-muted-foreground">
              Meet the team that&apos;s revolutionizing the mortgage industry.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <div className="text-2xl font-bold text-primary">VK</div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Vishal Garg
                </h3>
                <p className="text-primary font-medium mb-3">CEO & Founder</p>
                <p className="text-sm text-muted-foreground">
                  Vishal founded Better with the vision of making homeownership
                  accessible to everyone through technology and transparency.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <div className="text-2xl font-bold text-primary">KG</div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Kevin Ryan
                </h3>
                <p className="text-primary font-medium mb-3">Chairman</p>
                <p className="text-sm text-muted-foreground">
                  Kevin brings decades of experience in building and scaling
                  technology companies to Better&apos;s mission.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <div className="text-2xl font-bold text-primary">TK</div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Tim Mayopoulos
                </h3>
                <p className="text-primary font-medium mb-3">President</p>
                <p className="text-sm text-muted-foreground">
                  Tim leads Better&apos;s strategic initiatives and brings
                  extensive experience from the financial services industry.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Timeline />

      {/* CTA Section */}
      <section className="py-20 px-4  text-primary-foreground bg-emerald-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
            Ready to experience Better?
          </h2>
          <p className="text-xl mb-8 opacity-90 text-pretty">
            Join thousands of satisfied customers who chose Better for their
            mortgage needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6"
            >
              <Link href="/start">
                Get started today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              <Link href="/mortgage-calculator">Calculate your payment</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
