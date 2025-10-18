export class SignedAgent {
  #signature: string;
  #entrypoint: string;

  constructor(signature: string, entrypoint: string) {
    this.#signature = signature;
    this.#entrypoint = entrypoint;
  }

  // Pull user from DB with short information & return as JWT ( for display only )
  signUserShort(userId: string) {}

  // Pull user_organisation from DB if affiliated & return as JWT ( for display only )
  signUserOrganisation(userId: string, organisation: string) {}
}

export const createSignAgent = (signature: string, entrypoint: string) => {
  const signAgent = new SignedAgent(signature, entrypoint);
  return signAgent;
};
