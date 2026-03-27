<script lang="ts">
	import { onMount } from 'svelte';
	import type { ActionData, PageData } from './$types';
	import flatpickr from 'flatpickr';
	import 'flatpickr/dist/flatpickr.min.css';

	let { data, form }: { data: PageData; form: ActionData } = $props();
	let performanceDates = $state<string[]>([]);
	let datePickerInput: HTMLInputElement | null = null;
	let datePickerInstance: ReturnType<typeof flatpickr> | null = null;

	onMount(() => {
		if (!datePickerInput) return;

		datePickerInstance = flatpickr(datePickerInput, {
			mode: 'multiple',
			dateFormat: 'Y-m-d',
			onChange: (selectedDates) => {
				performanceDates = selectedDates
					.map((dateValue) => dateValue.toISOString().slice(0, 10))
					.sort();
			}
		});

		return () => {
			if (datePickerInstance && !Array.isArray(datePickerInstance)) {
				datePickerInstance.destroy();
			}
			datePickerInstance = null;
		};
	});

	const removePerformanceDate = (dateToRemove: string) => {
		performanceDates = performanceDates.filter((dateValue) => dateValue !== dateToRemove);
		if (datePickerInstance && !Array.isArray(datePickerInstance)) {
			datePickerInstance.setDate(performanceDates, true, 'Y-m-d');
		}
	};
</script>

<svelte:head>
	<title>Admin Performances | Derrick Ballard</title>
</svelte:head>

<section class="adminSection">
	<h1>Admin: Create Performance</h1>

	<form
		method="post"
		action="?/createPerformance"
		enctype="multipart/form-data"
		class="performanceForm"
	>
		<label>
			Opera Name
			<input name="operaName" type="text" required />
		</label>

		<label>
			Role
			<input name="role" type="text" required />
		</label>

		<label>
			Venue
			<input
				name="venue"
				type="text"
				list="venueSuggestions"
				placeholder="Select or type a venue"
				required
			/>
			<datalist id="venueSuggestions">
				{#each data.venues as venueOption (venueOption)}
					<option value={venueOption}></option>
				{/each}
			</datalist>
		</label>

		<div class="datesSection">
			<p class="fieldLabel">Performance Dates</p>
			<input
				bind:this={datePickerInput}
				type="text"
				placeholder="Select one or more performance dates"
				aria-label="Performance dates picker"
			/>
			<div class="dateList">
				{#if performanceDates.length === 0}
					<p class="dateHint">No dates selected yet.</p>
				{:else}
					{#each performanceDates as dateValue (dateValue)}
						<div class="datePill">
							<span class="dateValue">{dateValue}</span>
							<button
								type="button"
								class="pillRemoveButton"
								aria-label={`Remove ${dateValue}`}
								onclick={() => removePerformanceDate(dateValue)}
							>
								×
							</button>
							<input type="hidden" name="performanceDates" value={dateValue} />
						</div>
					{/each}
				{/if}
			</div>
		</div>

		<label>
			Image
			<input name="image" type="file" accept="image/*" required />
		</label>

		<button type="submit">Create Performance</button>
	</form>

	{#if form?.error}
		<p class="message error">{form.error}</p>
	{/if}

	{#if form?.success}
		<p class="message success">Performance created successfully.</p>
	{/if}
</section>

<section class="adminSection">
	<h2>Existing Performances</h2>
	<div class="performanceList">
		{#each data.performances as existingPerformance (existingPerformance.id)}
			<article class="performanceCard">
				<img src={existingPerformance.imageUrl} alt={`${existingPerformance.operaName} artwork`} />
				<div>
					<h3>{existingPerformance.operaName}</h3>
					<p><strong>Role:</strong> {existingPerformance.role}</p>
					<p><strong>Venue:</strong> {existingPerformance.venue}</p>
					<p><strong>Dates:</strong> {existingPerformance.dates}</p>
				</div>
			</article>
		{:else}
			<p>No performances added yet.</p>
		{/each}
	</div>
</section>

<style>
	.adminSection {
		padding-top: 2rem;
	}

	h1,
	h2 {
		margin: 0 0 1rem;
		font-weight: 500;
	}

	.performanceForm {
		display: grid;
		gap: 0.9rem;
		max-width: 700px;
	}

	label {
		display: grid;
		gap: 0.35rem;
		font-size: 0.9rem;
	}

	.datesSection {
		display: grid;
		gap: 0.55rem;
	}

	.fieldLabel {
		margin: 0;
		font-size: 0.9rem;
	}

	.dateList {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.datePill {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.2rem 0.3rem 0.2rem 0.5rem;
		border: 1px solid #3a3024;
		border-radius: 999px;
		background: rgba(19, 17, 14, 0.6);
	}

	.dateHint {
		margin: 0;
		color: #b9ab97;
		font-size: 0.85rem;
	}

	.dateValue {
		font-size: 0.8rem;
		line-height: 1.15;
		letter-spacing: 0.02em;
	}

	input {
		padding: 0.6rem 0.7rem;
		border: 1px solid #433729;
		background: #141210;
		color: #f4f0ea;
	}

	button {
		justify-self: start;
		padding: 0.62rem 1rem;
		border: 1px solid #cab089;
		background: transparent;
		color: #f4f0ea;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		cursor: pointer;
	}

	.pillRemoveButton {
		display: inline-grid;
		place-items: center;
		width: 1.15rem;
		height: 1.15rem;
		padding: 0;
		border: 1px solid #584633;
		border-radius: 50%;
		font-size: 0.85rem;
		line-height: 1;
	}

	.message {
		margin-top: 0.9rem;
	}

	.error {
		color: #f1a0a0;
	}

	.success {
		color: #b7dfb6;
	}

	.performanceList {
		display: grid;
		gap: 0.9rem;
	}

	.performanceCard {
		display: grid;
		grid-template-columns: 200px 1fr;
		gap: 1rem;
		padding: 0.9rem;
		border: 1px solid #2e2721;
		background: rgba(24, 21, 18, 0.7);
	}

	.performanceCard img {
		width: 100%;
		height: 100%;
		max-height: 160px;
		object-fit: cover;
	}

	.performanceCard h3 {
		margin: 0 0 0.4rem;
	}

	.performanceCard p {
		margin: 0.2rem 0;
	}

	@media (max-width: 700px) {
		.performanceCard {
			grid-template-columns: 1fr;
		}
	}
</style>
