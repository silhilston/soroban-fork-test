import { Button, Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import { GuessTheNumber } from "../components/GuessTheNumber"
import { labPrefix } from "../contracts/util"
import styles from "./Home.module.css"

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div>
			<h1>Soroban Fork-Test</h1>

			<p>
				A contribution-ready starter for a local Rust CLI that forks live
				Stellar mainnet state into a sandboxed testing environment. Use it to
				shape state-dependent contract tests, network-cloning edge cases, and
				the documentation that will guide contributors through the workflow.{" "}
				<Link
					to="https://github.com/silhilston/soroban-fork-test"
					className="Link Link--primary"
					target="_blank"
				>
					View repository
				</Link>
			</p>
		</div>

		<Card>
			<h2>
				<Icon.File06 size="lg" />
				Workspace Samples
			</h2>

			<p>
				<strong>Guess The Number:</strong> The scaffold stays functional while
				we evolve the fork-test workflow, so you can still exercise the sample
				contract client from the{" "}
				<Link
					to="https://github.com/stellar/soroban-examples"
					className="Link Link--primary"
					target="_blank"
				>
					Soroban examples
				</Link>{" "}
				using an automatically generated contract client.
			</p>

			<GuessTheNumber />

			<p>Or take a look at other sample contracts to get you started:</p>

			<nav>
				<Link to="https://github.com/OpenZeppelin/stellar-contracts/tree/main/examples">
					<Button variant="tertiary" size="md">
						OpenZeppelin sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
				<Link to="https://github.com/stellar/soroban-examples">
					<Button variant="tertiary" size="md">
						Soroban sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
			</nav>
		</Card>

		<Card>
			<h2>
				<Icon.Code02 size="lg" />
				Build the Fork-Test Flow
			</h2>

			<ol>
				<li>
					Add or adapt contract helpers under <code>/src/contracts</code>
				</li>
				<li>
					Keep the frontend and Rust workspace in sync with <code>npm start</code>
				</li>
				<li>
					Use the local sandbox to verify network-cloning and state replay
					assumptions
				</li>
				<li>
					Iterate on the CLI, memory-state handling, and issue-specific tests in
					small, reviewable steps
				</li>
			</ol>

			<p>
				The existing explorers remain available for debugging while this starter
				grows into the forked-mainnet tooling.{" "}
				<Link
					to="/debug"
					className="Link Link--primary"
				>
					Open the Contract Explorer
				</Link>
				<br />
				<Link
					to={labPrefix()}
					className="Link Link--primary"
				>
					Open the Transaction Explorer
				</Link>
				<br />
				Watch the full process in the{" "}
				<Link
					to="https://developers.stellar.org/docs/build/smart-contracts"
					className="Link Link--primary"
				>
					Stellar contract docs
				</Link>
			</p>
		</Card>

		<section>
			<Card>
				<Icon.Code02 size="lg" />
				<p>
					Invoke your smart contract using the{" "}
					<Link to="/debug" className="Link Link--primary">
						Contract Explorer
					</Link>
				</p>
			</Card>

			<Card>
				<Icon.SearchLg size="lg" />
				<p>
					Browse your local transactions with the{" "}
					<Link to={labPrefix()} className="Link Link--primary">
						Transaction Explorer
					</Link>
				</p>
			</Card>
		</section>
	</div>
)

export default Home
