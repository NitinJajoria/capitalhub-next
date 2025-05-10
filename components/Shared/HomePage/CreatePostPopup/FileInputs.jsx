"use client";

import React from "react";

/**
 * Component for hidden file inputs
 */
const FileInputs = ({ imageRef, videoRef, documentRef }) => {
	return (
		<>
			<input
				type="file"
				name="image"
				ref={imageRef}
				accept="image/*"
				multiple
				className="hidden"
			/>
			<input
				type="file"
				name="video"
				ref={videoRef}
				accept="video/*"
				className="hidden"
			/>
			<input type="file" name="document" ref={documentRef} className="hidden" />
		</>
	);
};

export default FileInputs;
