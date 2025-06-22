import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"

const CheckoutPage = () => {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-semibold mb-5">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shipping Information */}
        <Card>
          <CardHeader>
            <CardTitle>Shipping Information</CardTitle>
            <CardDescription>Enter your shipping details.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="John Doe" type="text" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" placeholder="123 Main St" type="text" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" placeholder="Anytown" type="text" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="grid gap-2">
                <Label htmlFor="state">State</Label>
                <Input id="state" placeholder="CA" type="text" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="zip">Zip Code</Label>
                <Input id="zip" placeholder="12345" type="text" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Information</CardTitle>
            <CardDescription>Enter your payment details.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="card-number">Card Number</Label>
              <Input id="card-number" placeholder="**** **** **** ****" type="text" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="grid gap-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input id="expiry" placeholder="MM/YY" type="text" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cvc">CVC</Label>
                <Input id="cvc" placeholder="123" type="text" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shipping Options */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Shipping Options</CardTitle>
          <CardDescription>Choose your preferred shipping method.</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup defaultValue="standard" className="flex flex-col space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="standard" id="r1" />
              <Label htmlFor="r1">Standard Shipping (5-7 days)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="express" id="r2" />
              <Label htmlFor="r2">Express Shipping (2-3 days)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="priority" id="r3" />
              <Label htmlFor="r3">Priority Shipping (1-2 days)</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Order Summary */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
          <CardDescription>Review your order before placing it.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>$99.99</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping:</span>
            <span>$9.99</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Total:</span>
            <span>$109.98</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button>Place Order</Button>
        </CardFooter>
      </Card>

      {/* Terms and Conditions */}
      <div className="mt-6 flex items-center space-x-2">
        <Checkbox id="terms" />
        <Label htmlFor="terms">
          I agree to the{" "}
          <a href="#" className="text-blue-500">
            Terms and Conditions
          </a>
        </Label>
      </div>

      <div className="mt-6">
        <Button>Confirm and Pay</Button>
      </div>
    </div>
  )
}

export default CheckoutPage
