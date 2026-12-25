export type Revision='A'|'B'|'C';
export type ReviewStatus='review'|'approved'|'changes';
export interface ApprovalValue{selected:Revision;records:Record<Revision,ReviewStatus>}
export interface ApprovalResult extends ApprovalValue{approved:Revision|null;current:ReviewStatus}
export interface ProofApproval extends HTMLElement{value:ApprovalValue;readonly result:ApprovalResult}
export interface ApprovalChange extends ApprovalResult{source:'select'|'approve'|'changes'|'review'}
declare global{interface HTMLElementTagNameMap{'rumble-proof-approval':ProofApproval}}
