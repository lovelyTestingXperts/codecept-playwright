export const orderStatuses = {
  pending: 'Pending',
  accepted: 'Accepted',
  processing: 'Processing',
  readyForHandoff: 'Ready for handoff',
  handedOff: 'Handed off',
  confirmed: 'Confirmed'
};

export const shipmentStatuses = {
  awaitingReceipt: 'Awaiting receipt',
  receivedAtHub: 'Received at hub',
  readyForDispatch: 'Ready for dispatch',
  inTransit: 'In transit',
  outForDelivery: 'Out for delivery',
  delivered: 'Delivered'
};

export const returnStatuses = {
  requested: 'Requested',
  approved: 'Approved',
  awaitingShipment: 'Awaiting shipment',
  received: 'Received',
  refundPending: 'Refund pending',
  refunded: 'Refunded',
  rejected: 'Rejected'
};

export const returnActionValues = {
  approved: 'APPROVED',
  awaitingShipment: 'AWAITING_SHIPMENT',
  received: 'RECEIVED',
  refundPending: 'REFUND_PENDING',
  refunded: 'REFUNDED',
  issueRefund: 'REFUND'
};

export const paymentMethods = {
  stripe: 'Stripe',
  paypal: 'PayPal'
};

export const paymentStatuses = {
  succeeded: 'succeeded',
  paid: 'Paid',
  unpaid: 'Unpaid',
  refunded: 'Refunded'
};

export const stripeTestCard = {
  number: '4242424242424242',
  expiry: '12/28',
  cvc: '123',
  zip: '90210'
};

export const userRoles = {
  customer: 'Customer',
  seller: 'Seller',
  admin: 'Admin'
};
