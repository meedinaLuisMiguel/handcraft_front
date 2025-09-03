import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MessageCircle, Clock, MapPin } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start space-x-4">
            <Mail className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">Email Support</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">support@handcraft.com</p>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                For general inquiries and support
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <MessageCircle className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">Live Chat</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">Available on our platform</p>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Connect directly with artisans
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Clock className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">Response Time</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">Within 24 hours</p>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Monday - Friday, 9 AM - 6 PM EST
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <MapPin className="w-6 h-6 text-primary mt-1" />
            <div>
              <h3 className="font-semibold font-[family-name:var(--font-space-grotesk)]">Global Community</h3>
              <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                Connecting artisans worldwide
              </p>
              <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                From Mexico to Japan to Italy
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-[family-name:var(--font-space-grotesk)]">Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">
              How do I contact an artisan directly?
            </h4>
            <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Visit any product page and click "Contact Artisan" to start a conversation about custom orders or
              questions.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">
              How do I become a seller?
            </h4>
            <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              Click "Become a Seller" on our homepage to create your artisan profile and start listing your handcrafted
              items.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 font-[family-name:var(--font-space-grotesk)]">
              What payment methods do you accept?
            </h4>
            <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">
              We accept all major credit cards, PayPal, and other secure payment methods through our platform.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
