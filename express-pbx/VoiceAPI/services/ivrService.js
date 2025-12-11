import { telnyxService } from "./telnyxService.js";
import * as db from "../../utils/databaseUtils.js";

export class IvrService {
	// Start IVR menu for a call
	async startIvrMenu(callId, ivrExtension) {
		try {
			console.log(`🎯 Starting IVR menu for call ${callId}`);
			
			const gatherOptions = {
				prompt: ivrExtension.prompt,
				minDigits: 1,
				maxDigits: ivrExtension.maxDigits || 1,
				timeout: (ivrExtension.timeout || 10) * 1000, // Convert to milliseconds
				terminatingDigit: "#",
				clientState: {
					action: "ivr_menu",
					ivrExtension: ivrExtension.extension,
					destinations: ivrExtension.destination,
					timeoutDestination: ivrExtension.timeoutDestination
				}
			};

			return await telnyxService.gatherDigits(callId, gatherOptions);
		} catch (error) {
			console.error(`❌ Error starting IVR menu for call ${callId}:`, error);
			throw error;
		}
	}

	// Process IVR digit selection
	async processIvrSelection(callId, digit, clientState) {
		try {
			console.log(`🎯 Processing IVR selection: digit ${digit} for call ${callId}`);
			
			const { destinations, timeoutDestination } = clientState;
			
			// Find matching destination for the pressed digit
			const selectedOption = destinations.find(dest => dest[digit]);
			
			if (selectedOption) {
				const targetExtension = selectedOption[digit];
				console.log(`🎯 IVR routing to extension: ${targetExtension}`);
				
				// Look up the target extension details
				const extensionDetails = db.lookupExtensionByNumber(targetExtension);
				
				if (extensionDetails) {
					return await this.routeToExtension(callId, extensionDetails);
				} else {
					console.error(`❌ Target extension ${targetExtension} not found`);
					return await this.routeToFallback(callId, timeoutDestination);
				}
			} else {
				console.log(`🎯 Invalid IVR selection: ${digit}, routing to timeout destination`);
				return await this.routeToFallback(callId, timeoutDestination);
			}
		} catch (error) {
			console.error(`❌ Error processing IVR selection for call ${callId}:`, error);
			throw error;
		}
	}

	// Handle IVR timeout
	async processIvrTimeout(callId, clientState) {
		try {
			console.log(`⏰ IVR timeout for call ${callId}, routing to fallback`);
			const { timeoutDestination } = clientState;
			return await this.routeToFallback(callId, timeoutDestination);
		} catch (error) {
			console.error(`❌ Error processing IVR timeout for call ${callId}:`, error);
			throw error;
		}
	}

	// Route to specific extension (could be extension or ring group)
	async routeToExtension(callId, extensionDetails) {
		try {
			if (extensionDetails.type === "ringGroup") {
				console.log(`🎯 Routing to ring group: ${extensionDetails.name}`);
				return await telnyxService.dialMultiple(
					callId,
					extensionDetails.destination,
					extensionDetails.ringStrategy || "simultaneous",
					{
						from: process.env.TELNYX_NUMBER,
						timeout: parseInt(extensionDetails.timeout) || 30
					}
				);
			} else {
				console.log(`🎯 Routing to extension: ${extensionDetails.name}`);
				return await telnyxService.transferToSip(callId, extensionDetails.destination, {
					timeout: parseInt(extensionDetails.timeout) || 30
				});
			}
		} catch (error) {
			console.error(`❌ Error routing to extension:`, error);
			throw error;
		}
	}

	// Route to fallback destination
	async routeToFallback(callId, fallbackExtension) {
		try {
			console.log(`🎯 Routing to fallback extension: ${fallbackExtension}`);
			const extensionDetails = db.lookupExtensionByNumber(fallbackExtension);
			
			if (extensionDetails) {
				return await this.routeToExtension(callId, extensionDetails);
			} else {
				console.error(`❌ Fallback extension ${fallbackExtension} not found`);
				return await telnyxService.hangupCall(callId);
			}
		} catch (error) {
			console.error(`❌ Error routing to fallback:`, error);
			throw error;
		}
	}
}

// Create singleton instance
export const ivrService = new IvrService();