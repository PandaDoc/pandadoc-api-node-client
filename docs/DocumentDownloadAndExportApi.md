# .DocumentDownloadAndExportApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createExportDocxTask**](DocumentDownloadAndExportApi.md#createExportDocxTask) | **POST** /public/beta/documents/{document_id}/docx-export-tasks | [Beta] Create DOCX Export Task
[**detailsDocxExportTask**](DocumentDownloadAndExportApi.md#detailsDocxExportTask) | **GET** /public/beta/documents/{document_id}/docx-export-tasks/{task_id} | [Beta] Get DOCX Export Task
[**downloadDocument**](DocumentDownloadAndExportApi.md#downloadDocument) | **GET** /public/v1/documents/{document_id}/download | Download Document
[**downloadProtectedDocument**](DocumentDownloadAndExportApi.md#downloadProtectedDocument) | **GET** /public/v1/documents/{document_id}/download-protected | Download Protected Document


# **createExportDocxTask**
> DocumentDocxExport createExportDocxTask()

> ⏱️ Export as DOCX is a non-blocking (asynchronous) operation > The document generation process may take some time. > With a successful request, you receive a response with task ID, status **created** and document id. After process completes, usually in a few minutes, the task status moves to the **done** state. > You can download documents up to 300 pages. For documents of 301+ pages, you will receive an error “400: The number of pages more then limit 300” 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentDownloadAndExportApi(configuration);

const body:pd_api.DocumentDownloadAndExportApiCreateExportDocxTaskRequest = {
  // string | The unique identifier of the document. 
  documentId: "D3okRfgHRX7NEhavcACReB",
};

apiInstance.createExportDocxTask(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | The unique identifier of the document.  | defaults to undefined


### Return type

**DocumentDocxExport**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Export DOCX task was created. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **detailsDocxExportTask**
> DocxExportTaskResponse detailsDocxExportTask()

> 📘 This endpoint returns the current state of a DOCX export task for a document. > The endpoint supports downloading only multiple files if the document contains several sections. Downloading as a single file in this case is not possible. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentDownloadAndExportApi(configuration);

const body:pd_api.DocumentDownloadAndExportApiDetailsDocxExportTaskRequest = {
  // string | The unique identifier of the document. 
  documentId: "D3okRfgHRX7NEhavcACReB",
  // string | Specify Task id.
  taskId: "nPh2PDhFdDqAES9k64h9qX",
};

apiInstance.detailsDocxExportTask(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | The unique identifier of the document.  | defaults to undefined
 **taskId** | [**string**] | Specify Task id. | defaults to undefined


### Return type

**DocxExportTaskResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Got state of export DOCX task. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **downloadDocument**
> HttpFile | void downloadDocument()

Download documents as a PDF. > ❗️ Downloading completed and signed documents > > To download completed and signed documents, you should use the [Download Protected Document](https://developers.pandadoc.com/reference/download-protected-document) endpoint instead. See the [How to download a completed document](https://developers.pandadoc.com/docs/how-to-download-completed-document) guide for details. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentDownloadAndExportApi(configuration);

const body:pd_api.DocumentDownloadAndExportApiDownloadDocumentRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // string | HEX code (for example `#FF5733`). (optional)
  watermarkColor: "#FF5733",
  // number | Font size of the watermark. (optional)
  watermarkFontSize: 12,
  // number | In range 0.0-1.0 (optional)
  watermarkOpacity: 0.5,
  // string | Specify watermark text. (optional)
  watermarkText: "John Doe inc.",
  // boolean | Download document bundle as a zip-archive of separate PDFs (1 file per section). (optional)
  separateFiles: false,
};

apiInstance.downloadDocument(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined
 **watermarkColor** | [**string**] | HEX code (for example &#x60;#FF5733&#x60;). | (optional) defaults to undefined
 **watermarkFontSize** | [**number**] | Font size of the watermark. | (optional) defaults to undefined
 **watermarkOpacity** | [**number**] | In range 0.0-1.0 | (optional) defaults to undefined
 **watermarkText** | [**string**] | Specify watermark text. | (optional) defaults to undefined
 **separateFiles** | [**boolean**] | Download document bundle as a zip-archive of separate PDFs (1 file per section). | (optional) defaults to false


### Return type

**HttpFile | void**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/pdf, application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**202** | The signed document file is not ready yet (for example, a bundle overall PDF or ZIP is still being produced). Retry after the indicated number of seconds. No response body is returned.  |  * Retry-After - Seconds to wait before retrying when the requested file is being produced. <br>  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **downloadProtectedDocument**
> HttpFile | void downloadProtectedDocument()

Download a completed document as a verifiable PDF (Download Protected Document) > 🚧 Production key only >  > This endpoint only works with a Production key. You\'ll get a 401 Unauthorized error when trying to use a Sandbox key.  Download a signed PDF of a completed document 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentDownloadAndExportApi(configuration);

const body:pd_api.DocumentDownloadAndExportApiDownloadProtectedDocumentRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // boolean | Download document bundle as a zip-archive of separate PDFs (1 file per section; when combined with `certificate=single`, the archive also includes a separate consolidated certificate PDF).  (optional)
  separateFiles: false,
  // DocumentDownloadCertificateModeEnum | Select the certificate mode for the downloaded document. `per_section` includes a certificate after each section; `single` (beta) places one consolidated certificate at the end of the combined PDF, or as a separate certificate PDF (`certificate_{ref_number}.pdf`) alongside certificate-free section PDFs when `separate_files=true`; `no_certificate` omits it. Workspace settings do not restrict the requested mode. If omitted, the document is downloaded with `per_section`.  (optional)
  certificate: "per_section",
};

apiInstance.downloadProtectedDocument(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined
 **separateFiles** | [**boolean**] | Download document bundle as a zip-archive of separate PDFs (1 file per section; when combined with &#x60;certificate&#x3D;single&#x60;, the archive also includes a separate consolidated certificate PDF).  | (optional) defaults to false
 **certificate** | **DocumentDownloadCertificateModeEnum** | Select the certificate mode for the downloaded document. &#x60;per_section&#x60; includes a certificate after each section; &#x60;single&#x60; (beta) places one consolidated certificate at the end of the combined PDF, or as a separate certificate PDF (&#x60;certificate_{ref_number}.pdf&#x60;) alongside certificate-free section PDFs when &#x60;separate_files&#x3D;true&#x60;; &#x60;no_certificate&#x60; omits it. Workspace settings do not restrict the requested mode. If omitted, the document is downloaded with &#x60;per_section&#x60;.  | (optional) defaults to undefined


### Return type

**HttpFile | void**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/pdf, application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**202** | The signed document file is not ready yet (for example, a bundle overall PDF or ZIP is still being produced). Retry after the indicated number of seconds. No response body is returned.  |  * Retry-After - Seconds to wait before retrying when the requested file is being produced. <br>  |
**400** | Invalid certificate mode or a mode unsupported for the document. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | The document is in a conflicting state, or the requested signed file is still being produced. When a certificate mode is requested and generation is in progress, retry after the number of seconds in &#x60;Retry-After&#x60;.  |  * Retry-After - Seconds to wait before retrying when the requested file is being produced. <br>  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

