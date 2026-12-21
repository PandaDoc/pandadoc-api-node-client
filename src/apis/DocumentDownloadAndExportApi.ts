// TODO: better import syntax?
import {BaseAPIRequestFactory, RequiredError, COLLECTION_FORMATS} from './baseapi';
import {Configuration} from '../configuration';
import {RequestContext, HttpMethod, ResponseContext, HttpFile, HttpInfo} from '../http/http';
import * as FormData from "form-data";
import { URLSearchParams } from 'url';
import {ObjectSerializer} from '../models/ObjectSerializer';
import {ApiException} from './exception';
import {canConsumeForm, isCodeInRange} from '../util';
import { readRawBodyAndParse, tryParseRawBody } from '../pandadoc/httpErrorBody';
import {SecurityAuthentication} from '../auth/auth';


import { ApiError } from '../models/ApiError';
import { AuthenticationError } from '../models/AuthenticationError';
import { ConflictError } from '../models/ConflictError';
import { DocumentDocxExport } from '../models/DocumentDocxExport';
import { DocumentDownloadCertificateModeEnum } from '../models/DocumentDownloadCertificateModeEnum';
import { DocumentDownloadValidationError } from '../models/DocumentDownloadValidationError';
import { DocxExportTaskResponse } from '../models/DocxExportTaskResponse';
import { NotFoundError } from '../models/NotFoundError';
import { PermissionError } from '../models/PermissionError';
import { RequestError } from '../models/RequestError';
import { TooManyRequestsError } from '../models/TooManyRequestsError';

/**
 * no description
 */
export class DocumentDownloadAndExportApiRequestFactory extends BaseAPIRequestFactory {

    /**
     * > ⏱️ Export as DOCX is a non-blocking (asynchronous) operation > The document generation process may take some time. > With a successful request, you receive a response with task ID, status **created** and document id. After process completes, usually in a few minutes, the task status moves to the **done** state. > You can download documents up to 300 pages. For documents of 301+ pages, you will receive an error “400: The number of pages more then limit 300” 
     * [Beta] Create DOCX Export Task
     * @param documentId The unique identifier of the document. 
     */
    public async createExportDocxTask(documentId: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'documentId' is not null or undefined
        if (documentId === null || documentId === undefined) {
            throw new RequiredError("DocumentDownloadAndExportApi", "createExportDocxTask", "documentId");
        }


        // Path Params
        const localVarPath = '/public/beta/documents/{document_id}/docx-export-tasks'
            .replace('{' + 'document_id' + '}', encodeURIComponent(String(documentId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.POST);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["apiKey"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        // Apply auth methods
        authMethod = _config.authMethods["oauth2"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * > 📘 This endpoint returns the current state of a DOCX export task for a document. > The endpoint supports downloading only multiple files if the document contains several sections. Downloading as a single file in this case is not possible. 
     * [Beta] Get DOCX Export Task
     * @param documentId The unique identifier of the document. 
     * @param taskId Specify Task id.
     */
    public async detailsDocxExportTask(documentId: string, taskId: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'documentId' is not null or undefined
        if (documentId === null || documentId === undefined) {
            throw new RequiredError("DocumentDownloadAndExportApi", "detailsDocxExportTask", "documentId");
        }


        // verify required parameter 'taskId' is not null or undefined
        if (taskId === null || taskId === undefined) {
            throw new RequiredError("DocumentDownloadAndExportApi", "detailsDocxExportTask", "taskId");
        }


        // Path Params
        const localVarPath = '/public/beta/documents/{document_id}/docx-export-tasks/{task_id}'
            .replace('{' + 'document_id' + '}', encodeURIComponent(String(documentId)))
            .replace('{' + 'task_id' + '}', encodeURIComponent(String(taskId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["apiKey"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        // Apply auth methods
        authMethod = _config.authMethods["oauth2"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Download documents as a PDF. > ❗️ Downloading completed and signed documents > > To download completed and signed documents, you should use the [Download Protected Document](https://developers.pandadoc.com/reference/download-protected-document) endpoint instead. See the [How to download a completed document](https://developers.pandadoc.com/docs/how-to-download-completed-document) guide for details. 
     * Download Document
     * @param documentId Specify document ID. 
     * @param watermarkColor HEX code (for example &#x60;#FF5733&#x60;).
     * @param watermarkFontSize Font size of the watermark.
     * @param watermarkOpacity In range 0.0-1.0
     * @param watermarkText Specify watermark text.
     * @param separateFiles Download document bundle as a zip-archive of separate PDFs (1 file per section).
     */
    public async downloadDocument(documentId: string, watermarkColor?: string, watermarkFontSize?: number, watermarkOpacity?: number, watermarkText?: string, separateFiles?: boolean, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'documentId' is not null or undefined
        if (documentId === null || documentId === undefined) {
            throw new RequiredError("DocumentDownloadAndExportApi", "downloadDocument", "documentId");
        }







        // Path Params
        const localVarPath = '/public/v1/documents/{document_id}/download'
            .replace('{' + 'document_id' + '}', encodeURIComponent(String(documentId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (watermarkColor !== undefined) {
            requestContext.setQueryParam("watermark_color", ObjectSerializer.serialize(watermarkColor, "string", ""));
        }

        // Query Params
        if (watermarkFontSize !== undefined) {
            requestContext.setQueryParam("watermark_font_size", ObjectSerializer.serialize(watermarkFontSize, "number", ""));
        }

        // Query Params
        if (watermarkOpacity !== undefined) {
            requestContext.setQueryParam("watermark_opacity", ObjectSerializer.serialize(watermarkOpacity, "number", "float"));
        }

        // Query Params
        if (watermarkText !== undefined) {
            requestContext.setQueryParam("watermark_text", ObjectSerializer.serialize(watermarkText, "string", ""));
        }

        // Query Params
        if (separateFiles !== undefined) {
            requestContext.setQueryParam("separate_files", ObjectSerializer.serialize(separateFiles, "boolean", ""));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["apiKey"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        // Apply auth methods
        authMethod = _config.authMethods["oauth2"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Download a completed document as a verifiable PDF (Download Protected Document) > 🚧 Production key only >  > This endpoint only works with a Production key. You\'ll get a 401 Unauthorized error when trying to use a Sandbox key.  Download a signed PDF of a completed document 
     * Download Protected Document
     * @param documentId Specify document ID. 
     * @param separateFiles Download document bundle as a zip-archive of separate PDFs (1 file per section; when combined with &#x60;certificate&#x3D;single&#x60;, the archive also includes a separate consolidated certificate PDF). 
     * @param certificate Select the certificate mode for the downloaded document. &#x60;per_section&#x60; includes a certificate after each section; &#x60;single&#x60; (beta) places one consolidated certificate at the end of the combined PDF, or as a separate certificate PDF (&#x60;certificate_{ref_number}.pdf&#x60;) alongside certificate-free section PDFs when &#x60;separate_files&#x3D;true&#x60;; &#x60;no_certificate&#x60; omits it. Workspace settings do not restrict the requested mode. If omitted, the document is downloaded with &#x60;per_section&#x60;. 
     */
    public async downloadProtectedDocument(documentId: string, separateFiles?: boolean, certificate?: DocumentDownloadCertificateModeEnum, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'documentId' is not null or undefined
        if (documentId === null || documentId === undefined) {
            throw new RequiredError("DocumentDownloadAndExportApi", "downloadProtectedDocument", "documentId");
        }




        // Path Params
        const localVarPath = '/public/v1/documents/{document_id}/download-protected'
            .replace('{' + 'document_id' + '}', encodeURIComponent(String(documentId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")

        // Query Params
        if (separateFiles !== undefined) {
            requestContext.setQueryParam("separate_files", ObjectSerializer.serialize(separateFiles, "boolean", ""));
        }

        // Query Params
        if (certificate !== undefined) {
            requestContext.setQueryParam("certificate", ObjectSerializer.serialize(certificate, "DocumentDownloadCertificateModeEnum", ""));
        }


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["apiKey"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        // Apply auth methods
        authMethod = _config.authMethods["oauth2"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

}

export class DocumentDownloadAndExportApiResponseProcessor {

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to createExportDocxTask
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async createExportDocxTaskWithHttpInfo(response: ResponseContext): Promise<HttpInfo<DocumentDocxExport >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: DocumentDocxExport = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "DocumentDocxExport", ""
            ) as DocumentDocxExport;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("401", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Authentication error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("403", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Permission error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Not found error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("429", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Too many requests error", body, response.headers, rawBody, rawBodyParsed);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: DocumentDocxExport = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "DocumentDocxExport", ""
            ) as DocumentDocxExport;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        const rawBodyAny: string | Buffer | undefined = await response.getBodyAsAny();
        let rawBody: string | undefined = undefined;
        let rawBodyParsed: any = rawBodyAny;
        if (typeof rawBodyAny === "string") {
            rawBody = rawBodyAny;
            rawBodyParsed = tryParseRawBody(rawBodyAny, contentType);
        }
        throw new ApiException<string | Buffer | undefined>(response.httpStatusCode, "Unknown API Status Code!", rawBodyAny, response.headers, rawBody, rawBodyParsed);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to detailsDocxExportTask
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async detailsDocxExportTaskWithHttpInfo(response: ResponseContext): Promise<HttpInfo<DocxExportTaskResponse >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: DocxExportTaskResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "DocxExportTaskResponse", ""
            ) as DocxExportTaskResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("401", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Authentication error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("403", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Permission error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Not found error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("429", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Too many requests error", body, response.headers, rawBody, rawBodyParsed);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: DocxExportTaskResponse = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "DocxExportTaskResponse", ""
            ) as DocxExportTaskResponse;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        const rawBodyAny: string | Buffer | undefined = await response.getBodyAsAny();
        let rawBody: string | undefined = undefined;
        let rawBodyParsed: any = rawBodyAny;
        if (typeof rawBodyAny === "string") {
            rawBody = rawBodyAny;
            rawBodyParsed = tryParseRawBody(rawBodyAny, contentType);
        }
        throw new ApiException<string | Buffer | undefined>(response.httpStatusCode, "Unknown API Status Code!", rawBodyAny, response.headers, rawBody, rawBodyParsed);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to downloadDocument
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async downloadDocumentWithHttpInfo(response: ResponseContext): Promise<HttpInfo<HttpFile | void >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: HttpFile = await response.getBodyAsFile() as any as HttpFile;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("202", response.httpStatusCode)) {
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, undefined);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: RequestError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "RequestError", "binary"
            ) as RequestError;
            throw new ApiException<RequestError>(response.httpStatusCode, "Bad Request", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("401", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: AuthenticationError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "AuthenticationError", "binary"
            ) as AuthenticationError;
            throw new ApiException<AuthenticationError>(response.httpStatusCode, "Authentication error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("403", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: PermissionError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "PermissionError", "binary"
            ) as PermissionError;
            throw new ApiException<PermissionError>(response.httpStatusCode, "Permission error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: NotFoundError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "NotFoundError", "binary"
            ) as NotFoundError;
            throw new ApiException<NotFoundError>(response.httpStatusCode, "Not found", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("409", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ConflictError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ConflictError", "binary"
            ) as ConflictError;
            throw new ApiException<ConflictError>(response.httpStatusCode, "Conflict", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("429", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: TooManyRequestsError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "TooManyRequestsError", "binary"
            ) as TooManyRequestsError;
            throw new ApiException<TooManyRequestsError>(response.httpStatusCode, "Too Many Requests", body, response.headers, rawBody, rawBodyParsed);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: HttpFile | void = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "HttpFile | void", "binary"
            ) as HttpFile | void;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        const rawBodyAny: string | Buffer | undefined = await response.getBodyAsAny();
        let rawBody: string | undefined = undefined;
        let rawBodyParsed: any = rawBodyAny;
        if (typeof rawBodyAny === "string") {
            rawBody = rawBodyAny;
            rawBodyParsed = tryParseRawBody(rawBodyAny, contentType);
        }
        throw new ApiException<string | Buffer | undefined>(response.httpStatusCode, "Unknown API Status Code!", rawBodyAny, response.headers, rawBody, rawBodyParsed);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to downloadProtectedDocument
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async downloadProtectedDocumentWithHttpInfo(response: ResponseContext): Promise<HttpInfo<HttpFile | void >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: HttpFile = await response.getBodyAsFile() as any as HttpFile;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("202", response.httpStatusCode)) {
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, undefined);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: DocumentDownloadValidationError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "DocumentDownloadValidationError", "binary"
            ) as DocumentDownloadValidationError;
            throw new ApiException<DocumentDownloadValidationError>(response.httpStatusCode, "Invalid certificate mode or a mode unsupported for the document.", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("401", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: AuthenticationError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "AuthenticationError", "binary"
            ) as AuthenticationError;
            throw new ApiException<AuthenticationError>(response.httpStatusCode, "Authentication error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("403", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: PermissionError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "PermissionError", "binary"
            ) as PermissionError;
            throw new ApiException<PermissionError>(response.httpStatusCode, "Permission error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: NotFoundError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "NotFoundError", "binary"
            ) as NotFoundError;
            throw new ApiException<NotFoundError>(response.httpStatusCode, "Not found", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("409", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ConflictError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ConflictError", "binary"
            ) as ConflictError;
            throw new ApiException<ConflictError>(response.httpStatusCode, "The document is in a conflicting state, or the requested signed file is still being produced. When a certificate mode is requested and generation is in progress, retry after the number of seconds in &#x60;Retry-After&#x60;. ", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("429", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: TooManyRequestsError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "TooManyRequestsError", "binary"
            ) as TooManyRequestsError;
            throw new ApiException<TooManyRequestsError>(response.httpStatusCode, "Too Many Requests", body, response.headers, rawBody, rawBodyParsed);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: HttpFile | void = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "HttpFile | void", "binary"
            ) as HttpFile | void;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        const rawBodyAny: string | Buffer | undefined = await response.getBodyAsAny();
        let rawBody: string | undefined = undefined;
        let rawBodyParsed: any = rawBodyAny;
        if (typeof rawBodyAny === "string") {
            rawBody = rawBodyAny;
            rawBodyParsed = tryParseRawBody(rawBodyAny, contentType);
        }
        throw new ApiException<string | Buffer | undefined>(response.httpStatusCode, "Unknown API Status Code!", rawBodyAny, response.headers, rawBody, rawBodyParsed);
    }

}

