# .CreateDocumentsApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createDocument**](CreateDocumentsApi.md#createDocument) | **POST** /public/v1/documents | Create Document
[**createDocumentFromUpload**](CreateDocumentsApi.md#createDocumentFromUpload) | **POST** /public/v1/documents?upload | Create Document from File Upload


# **createDocument**
> DocumentCreateResponse createDocument(documentCreateRequest)

## Create from a template > See the [Create document from template](https://developers.pandadoc.com/docs/create-document-from-template) tutorial for details on how to use this endpoint, as well as a sample template.  ## Create from a URL > See the [Create from public PDF](https://developers.pandadoc.com/docs/create-and-send-a-document-from-a-publicly-available-pdf) guide for info about roles and fields, as well as PDF examples. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.CreateDocumentsApi(configuration);

const body:pd_api.CreateDocumentsApiCreateDocumentRequest = {
  // DocumentCreateRequest | The document to create. Send `template_uuid` (with optional `recipients`, `tokens`, `fields`, `pricing_tables`, and other template data) to create a document from a PandaDoc template, or `url` to create it from a publicly available PDF. The two variants are mutually exclusive. 
  documentCreateRequest: null,
  // string | Set this parameter as `ev1` if you want to create a document from PDF with Classic Editor when both editors are enabled for the workspace. (optional)
  editorVer: "ev2",
  // string | Set this parameter as `yes` or `1` or `true` (only when upload pdf with form fields) if you want to  respect form fields properties, like `required`. (optional)
  useFormFieldProperties: "true",
};

apiInstance.createDocument(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentCreateRequest** | **DocumentCreateRequest**| The document to create. Send &#x60;template_uuid&#x60; (with optional &#x60;recipients&#x60;, &#x60;tokens&#x60;, &#x60;fields&#x60;, &#x60;pricing_tables&#x60;, and other template data) to create a document from a PandaDoc template, or &#x60;url&#x60; to create it from a publicly available PDF. The two variants are mutually exclusive.  |
 **editorVer** | [**string**] | Set this parameter as &#x60;ev1&#x60; if you want to create a document from PDF with Classic Editor when both editors are enabled for the workspace. | (optional) defaults to undefined
 **useFormFieldProperties** | [**string**] | Set this parameter as &#x60;yes&#x60; or &#x60;1&#x60; or &#x60;true&#x60; (only when upload pdf with form fields) if you want to  respect form fields properties, like &#x60;required&#x60;. | (optional) defaults to undefined


### Return type

**DocumentCreateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **createDocumentFromUpload**
> DocumentCreateResponse createDocumentFromUpload()

## Create from an upload > See the [Create from PDF](https://developers.pandadoc.com/docs/create-document-from-file) tutorial for the usage specifics and sample PDF files.  **Note**: A file you upload is not stored in your PandaDoc account, so you have to upload it with every request. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.CreateDocumentsApi(configuration);

const body:pd_api.CreateDocumentsApiCreateDocumentFromUploadRequest = {
  // string | Set this parameter as `ev1` if you want to create a document from PDF with Classic Editor when both editors are enabled for the workspace. (optional)
  editorVer: "ev2",
  // string | Set this parameter as `yes` or `1` or `true` (only when upload pdf with form fields) if you want to  respect form fields properties, like `required`. (optional)
  useFormFieldProperties: "true",
  // HttpFile | Binary PDF File (optional)
  file: { data: Buffer.from(fs.readFileSync('/path/to/file', 'utf-8')), name: '/path/to/file' },
  // DocumentCreateByPdfRequest (optional)
  data: {
    editable: true,
    parseFormFields: true,
    fields: {
      "key": {
        value: null,
        role: "user",
      },
    },
    name: "API Sample Document from PandaDoc Template",
    folderUuid: "QMDSzwabfFzTgjW4kUijqQ",
    owner: {
      email: "john.doe@example.com",
      membershipId: "QMDSzwabfFzTgjW6KijHyu",
    },
    recipients: [
      null,
    ],
    tokens: [
      {
        name: "Client.CompanyName",
        value: "PandaDoc",
      },
    ],
    metadata: {},
    tags: ["created_via_api","test_document","created_from_source"],
  },
};

apiInstance.createDocumentFromUpload(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **editorVer** | [**string**] | Set this parameter as &#x60;ev1&#x60; if you want to create a document from PDF with Classic Editor when both editors are enabled for the workspace. | (optional) defaults to undefined
 **useFormFieldProperties** | [**string**] | Set this parameter as &#x60;yes&#x60; or &#x60;1&#x60; or &#x60;true&#x60; (only when upload pdf with form fields) if you want to  respect form fields properties, like &#x60;required&#x60;. | (optional) defaults to undefined
 **file** | [**HttpFile**] | Binary PDF File | (optional) defaults to undefined
 **data** | **DocumentCreateByPdfRequest** |  | (optional) defaults to undefined


### Return type

**DocumentCreateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

