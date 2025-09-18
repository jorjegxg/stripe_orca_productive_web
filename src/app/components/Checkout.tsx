import { FreeButton } from "./FreeButon";
import { PaidButton } from "./PaidButton";

const Checkout = () => {
  return (
    <div className="sr-root">
      <div className="sr-main">
        {<FreeButton />}
        {<PaidButton />}
      </div>
    </div>
  );
};

export default Checkout;
