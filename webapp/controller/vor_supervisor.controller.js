var string = "";
var attType = "";
var msg = "";
var vorId = "";
sap.ui.define([
			"sap/ui/core/mvc/Controller",
			"sap/ui/core/Fragment",
			"sap/ui/model/Filter",
			'sap/m/MessagePopover',
			'sap/m/MessageBox',
			'sap/m/MessagePopoverItem',
			"sap/ui/model/FilterOperator",
			"sap/m/MessageToast"
		], function (Controller, Fragment, Filter, MessagePopover, MessageBox, MessagePopoverItem, FilterOperator, MessageToast) {
			"use strict";

			return Controller.extend("vor.zvor_supervisor.controller.vor_supervisor", {
						onInit: function () {

							var complete_url = window.location.href;
							var pieces = complete_url.split("ccc");
							if (pieces.length === 2) {
								string = pieces[1];
								this.zrecord = string.substr(1, 10);
								vorId = this.zrecord;
							}

							var that = this;
							var oModel = that.getOwnerComponent().getModel();
							var sPath = "/notificationSubmitSet('" + this.zrecord + "')";

							oModel.read(sPath, {
								success: function (oData, response) {
									var oModel3 = new sap.ui.model.json.JSONModel(oData);
									var osf = that.getView().byId("mainForm1");
									osf.setModel(oModel3);
									
									if (oData.attachment1 === 'X') {
										that.getView().byId("idfront1").setVisible(false);
										that.getView().byId("onSaveFront1").setVisible(false);

									} else {
										that.getView().byId("onShowFront1").setVisible(false);
									}

									if (oData.attachment2 === 'X') {
										that.getView().byId("idfront2").setVisible(false);
										that.getView().byId("onSaveFront2").setVisible(false);

									} else {
										that.getView().byId("onShowFront2").setVisible(false);
									}

									if (oData.attachment3 === 'X') {
										that.getView().byId("idback1").setVisible(false);
										that.getView().byId("onSaveBack1").setVisible(false);

									} else {
										that.getView().byId("onShowFront3").setVisible(false);
									}

									if (oData.attachment4 === 'X') {
										that.getView().byId("idback2").setVisible(false);
										that.getView().byId("onSaveBack2").setVisible(false);

									} else {
										that.getView().byId("onShowFront4").setVisible(false);
									}

									if (oData.attachment5 === 'X') {
										that.getView().byId("idRight1").setVisible(false);
										that.getView().byId("onSaveRight1").setVisible(false);

									} else {
										that.getView().byId("onShowFront5").setVisible(false);
									}

									if (oData.attachment6 === 'X') {
										that.getView().byId("idRight2").setVisible(false);
										that.getView().byId("onSaveLeft2").setVisible(false);

									} else {
										that.getView().byId("onShowFront6").setVisible(false);
									}

									if (oData.attachment7 === 'X') {
										that.getView().byId("idLeft1").setVisible(false);
										that.getView().byId("onSaveLeft3").setVisible(false);

									} else {
										that.getView().byId("onShowFront7").setVisible(false);
									}
									if (oData.attachment8 === 'X') {
										that.getView().byId("idLeft2").setVisible(false);
										that.getView().byId("onSaveAdd1").setVisible(false);

									} else {
										that.getView().byId("onShowFront8").setVisible(false);
									}
									if (oData.attachment9 === 'X') {
										that.getView().byId("idAdd1").setVisible(false);
										that.getView().byId("onSaveAdd3").setVisible(false);

									} else {
										that.getView().byId("onShowFront9").setVisible(false);
									}
									if (oData.attachment10 === 'X') {
										that.getView().byId("idAdd2").setVisible(false);
										that.getView().byId("onSaveAdd2").setVisible(false);

									} else {
										that.getView().byId("onShowFront10").setVisible(false);
									}

								},
								error: function (oData, response) {

								}
							});

						},

						onSaveHeader: function () {
							var oModel = this.getOwnerComponent().getModel();
							var latitude = this.getView().byId("idLat").getValue();
							var longitude = this.getView().byId("idLong").getValue();
							var truckNum = this.getView().byId("TruckNum").getValue(); 
							// var problemtype = this.getView().byId("CB").getSelectedKey();

							var Entry = {

								latitude: latitude,
								longitude: longitude,
								truckNum: truckNum,
								// problemtype: problemtype,
								vor_id: vorId

							};

							oModel.create("/SupervisorSet",
								Entry, {
									success: function (data) {

								if (data.eMsg === "") {
									 msg = "Claim ID is saved";
								vorId =  data.vor_id ;
								} else {
									msg = data.eMsg;
								}

										sap.m.MessageBox.alert(
											msg, {
												//			styleClass: bCompact ? "sapUiSizeCompact" : ""
												onClose: function (oAction) {
													//	window.print();
													// window.location.reload();
												}
											}

										);
									},
										error: function (data) {
								debugger;
								sap.m.MessageBox.alert(
									"Error in submitting Claim  !", {
										//			styleClass: bCompact ? "sapUiSizeCompact" : ""
										onClose: function (oAction) {
											//	window.print();
											// window.location.reload();
										}
									}

								);
							}
						});
},
									postFileToBackend: function (vorId1, attType1, filename, filetype, content) {
										var payload = {
											"zvor_id": vorId1,
											"Ztype": attType1,
											"Content": content,
											"Filename": filename,
											"Filetype": filetype

										};

										var oModel = this.getView().getModel();
										oModel.create("/attachmentsSet",
											payload, {
												success: function (oData, response) {
													msg = "File Has been Uploaded!!";
													sap.m.MessageBox.alert(
														msg, {
															//			styleClass: bCompact ? "sapUiSizeCompact" : ""
															onClose: function (oAction) {
																//	window.print();
																// window.location.reload();
															}
														}

													);
												},
												error: function (oError) {
													msg = "File Has been Uploaded!!";
													sap.m.MessageBox.alert(
														msg, {
															//			styleClass: bCompact ? "sapUiSizeCompact" : ""
															onClose: function (oAction) {
																//	window.print();
																// window.location.reload();
															}
														}

													);

												}
											});
									},

									onUpload: function (oEvent) {
										var oFileUploader = " ";

										var a = oEvent.getParameters();
										var c = a.id;
										var b = c.split('--');
										var id = b[2];
										var ApprovalLvl1 = "";
										if (id === "onSaveFront1") {
											attType = 'AT1';
											oFileUploader = this.getView().byId("idfront1");
										}

										if (id === "onSaveFront2") {
											attType = 'AT2';
											oFileUploader = this.getView().byId("idfront2");
										}

										if (id === "onSaveBack1") {
											attType = 'AT3';
											oFileUploader = this.getView().byId("idback1");
										}

										if (id === "onSaveBack2") {
											attType = 'AT4';
											oFileUploader = this.getView().byId("idback2");
										}

										if (id === "onSaveRight1") {
											attType = 'AT5';
											oFileUploader = this.getView().byId("idRight1");
										}

										if (id === "onSaveLeft2") {
											attType = 'AT6';
											oFileUploader = this.getView().byId("idRight2");
										}

										if (id === "onSaveLeft3") {
											attType = 'AT7';
											oFileUploader = this.getView().byId("idLeft1");
										}

										if (id === "onSaveAdd1") {
											attType = 'AT8';
											oFileUploader = this.getView().byId("idLeft2");
										}

										if (id === "onSaveAdd3") {
											attType = 'AT9';
											oFileUploader = this.getView().byId("idAdd1");
										}

										if (id === "onSaveAdd2") {
											attType = 'AT10';
											oFileUploader = this.getView().byId("idAdd2");
										}

										var that = this;
										var domRef = oFileUploader.getFocusDomRef();
										if (domRef.files.length !== 0) {
											var file = domRef.files[0];

											that.filenameLicense = file.name;
											that.filetypeLicense = file.type;
											// this.getView().byId("fileUploader").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												var vContent = e.currentTarget.result.replace("data:" + file.type + ";base64,", "");
												that.postFileToBackend(that.zrecord, attType, that.filenameLicense, that.filetypeLicense, vContent);
											};

											reader.readAsDataURL(file);
										}
									},
									//open agnecy file
									onShow: function (oEvent) {

										debugger;
										var a = oEvent.getParameters();
										var c = a.id;
										var b = c.split('--');
										var id = b[2];
										var ApprovalLvl1 = "";
										if (id === "onShowFront1") {
											ApprovalLvl1 = 'AT1';
										}

										if (id === "onShowFront2") {
											ApprovalLvl1 = 'AT2';
										}

										if (id === "onShowFront3") {
											ApprovalLvl1 = 'AT3';
										}

										if (id === "onShowFront4") {
											ApprovalLvl1 = 'AT1';
										}

										if (id === "onShowFront5") {
											ApprovalLvl1 = 'AT5';
										}

										if (id === "onShowFront6") {
											ApprovalLvl1 = 'AT6';
										}

										if (id === "onShowFront7") {
											ApprovalLvl1 = 'AT7';
										}
										if (id === "onShowFront8") {
											ApprovalLvl1 = 'AT8';
										}
										if (id === "onShowFront9") {
											ApprovalLvl1 = 'AT9';
										}

										if (id === "onShowFront10") {
											ApprovalLvl1 = 'AT10';
										}

										if (ApprovalLvl1 !== "") {
											//call SAP and get file data
											var that = this;
											var oModel = that.getOwnerComponent().getModel();
											var sPath = "/attachmentsSet(zvor_id=" + "'" + this.zrecord + "'" + ",Ztype=" + "'" + ApprovalLvl1 + "'" + ")"; // sap.ui.model.FilterOperator.EQ, Ztempid )";

											oModel.read(sPath, {
												success: function (oData, response) {
													//var oModel3 = new sap.ui.model.json.JSONModel(oData);
													var fMres = oData.Content;
													var fType = oData.Filetype;
													var fName = oData.Filename;

													fMres = "data:" + fType + ";base64," + fMres;

													if (!that.displayContent) {
														that.displayContent = sap.ui.xmlfragment("vor.zvor_supervisor.fragment.filepreview", that);
														that.getView().addDependent(that.displayContent);
													}

													var splitTest = fType.split("/");
													var mimType = splitTest[0];
													var fType = fName.split(".");
													var fileType = fType[1];

													switch (mimType) {
													case 'image':
														sap.ui.getCore().byId("idPdfViewer").setVisible(false);
														sap.ui.getCore().byId("image").setVisible(true);
														sap.ui.getCore().byId("image").setSrc(fMres);
														break;
													default:
														sap.ui.getCore().byId("idPdfViewer").setVisible(true);
														sap.ui.getCore().byId("image").setVisible(false);
														var html = sap.ui.getCore().byId("idPdfViewer");
														html.setContent('<iframe src="' + fMres +
															'" embedded="true" frameborder="0" target="_top" width="2000px" height="2000px"></iframe>');
														break;
													}
													debugger;
													if (fileType !== "docx" && fileType !== "pub" && fileType !== "xls" && fileType !== "ppt" && fileType !== "doc" &&
														fileType !==
														"xlsx") {
														that.displayContent.open();
														that.fragOpen = true;
													}
													if (that.fragOpen === undefined) {
														window.open(fMres, "_self");
														fMres = fMres.replace("data:APPLICATION/WWI;base64,", "");
													}

													//	this.displayContent.open();

												},
												error: function () {

													sap.m.MessageToast.show("No Data retreived");
												}

											});
										}

									},

									onPressBarCloseBtn: function (oEvent) {
										this.displayContent.close();
										this.fragOpen = undefined;
									},

									onSaveFront1: function () {
										var oFileUploader = this.getView().byId("idfront1");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idfront1").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "FRONT1",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									},

									onSaveFront2: function () {
										var oFileUploader = this.getView().byId("idfront2");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idfront2").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "FRONT2",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									},
									onSaveBack1: function () {
										var oFileUploader = this.getView().byId("idback1");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idback1").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "BACK1",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									},
									onSaveBack2: function () {
										var oFileUploader = this.getView().byId("idback2");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idback2").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "BACK2",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									},
									onSaveRight1: function () {
										var oFileUploader = this.getView().byId("idRight1");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idRight1").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "RIGHT1",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									},

									onSaveRight2: function () {
										var oFileUploader = this.getView().byId("idRight2");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idRight2").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "RIGHT2",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									},
									onSaveLeft1: function () {
										var oFileUploader = this.getView().byId("idLeft1");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idLeft1").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "LEFT1",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									},
									onSaveLeft2: function () {
										var oFileUploader = this.getView().byId("idLeft2");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idLeft2").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "LEFT2",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									},

									onSaveAdd1: function () {
										var oFileUploader = this.getView().byId("idAdd1");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idAdd1").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "ADD1",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									},
									onSaveAdd2: function () {
										var oFileUploader = this.getView().byId("idAdd2");
										var domRef = oFileUploader.getFocusDomRef();
										var file = domRef.files[0];
										if (domRef.files.length !== 0) {
											var that = this;
											this.filenameLicense = file.name;
											this.filetypeLicense = file.type;
											this.getView().byId("idAdd2").setValueState(sap.ui.core.ValueState.None);
											var reader = new FileReader();

											reader.onload = function (e) {
												debugger;
												//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
												//		"");
												var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
												//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
												var oDataModel = that.getView().getModel();
												var payLoad = {
													"zvor_id": that.getView().byId("idVor").getText(),
													"Ztype": "ADD2",
													//"Content": btoa(vContent),
													"Content": vContent,
													"Filename": that.filenameLicense,
													"Filetype": that.filetypeLicense

												};
												oDataModel.create("/attachmentsSet", payLoad, {
													success: function (oEvent) {
														sap.m.MessageToast.show("Success");
													},
													error: function (oError) {
														sap.m.MessageToast.show("error");
													}
												});
											};
											//file reader will start reading
											reader.readAsDataURL(file);
										}
									}

								});
						});